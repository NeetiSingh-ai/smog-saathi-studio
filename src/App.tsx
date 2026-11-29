import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { INDIAN_CITIES } from './engine/cities.ts';
import { generateActionPlan } from './engine/rulesEngine.ts';
import { validateAqiInput } from './engine/validation.ts';
import type {
  CityOption,
  CommuteMode,
  CookingFuel,
  HouseholdMember,
  Language,
  LiveAqiReading,
  UserProfileInput,
  WinterHeating,
} from './engine/types.ts';
import { STRINGS } from './i18n/strings.ts';
import { Header } from './components/Header.tsx';
import { ProfileForm } from './components/ProfileForm.tsx';
import { AqiStatusCard } from './components/AqiStatusCard.tsx';
import { GeminiSummaryPanel } from './components/GeminiSummaryPanel.tsx';
import { ActionPlanGroups } from './components/ActionPlanGroups.tsx';
import { FollowUpPanel, type FollowUpMessage } from './components/FollowUpPanel.tsx';
import { MedicalDisclaimer } from './components/MedicalDisclaimer.tsx';
import { MobileBottomNav } from './components/MobileBottomNav.tsx';

const DEFAULT_CITY = INDIAN_CITIES[0]; // New Delhi

export default function App() {
  const [language, setLanguage] = useState<Language>('en');
  const [selectedCity, setSelectedCity] = useState<CityOption>(DEFAULT_CITY);
  const [liveReading, setLiveReading] = useState<LiveAqiReading | null>(null);
  const [liveAqiLoading, setLiveAqiLoading] = useState(false);
  const [liveAqiError, setLiveAqiError] = useState<string | null>(null);

  const [manualAqiText, setManualAqiText] = useState('185');
  const [aqiValidationError, setAqiValidationError] = useState<string | null>(null);

  const [profile, setProfile] = useState<UserProfileInput>({
    aqi: 185,
    cityName: DEFAULT_CITY.name,
    aqiSource: 'live',
    household: ['children'],
    commute: 'two_wheeler',
    cookingFuel: 'lpg',
    winterHeating: 'none',
    hasPurifier: false,
    outdoorWork: false,
    language: 'en',
  });

  const [summaryText, setSummaryText] = useState<string | null>(null);
  const [summaryLoading, setSummaryLoading] = useState(false);
  const [summaryError, setSummaryError] = useState<string | null>(null);

  const [messages, setMessages] = useState<FollowUpMessage[]>([]);
  const [followUpSending, setFollowUpSending] = useState(false);
  const [followUpError, setFollowUpError] = useState<string | null>(null);

  const summaryAbortRef = useRef<AbortController | null>(null);

  const strings = STRINGS[language];

  // Keep <html lang="..."> synced for screen readers and Hindi pronunciation
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const effectiveProfile: UserProfileInput = useMemo(
    () => ({ ...profile, language }),
    [profile, language],
  );

  const plan = useMemo(
    () => generateActionPlan(effectiveProfile),
    [effectiveProfile],
  );

  const fetchGeminiSummary = useCallback(async (targetProfile: UserProfileInput) => {
    if (summaryAbortRef.current) {
      summaryAbortRef.current.abort();
    }
    const controller = new AbortController();
    summaryAbortRef.current = controller;

    setSummaryLoading(true);
    setSummaryError(null);

    try {
      const response = await fetch('/api/summary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(targetProfile),
        signal: controller.signal,
      });

      const data = (await response.json()) as { summary?: string; error?: string };
      if (!response.ok || !data.summary) {
        setSummaryError(
          data.error ??
            (targetProfile.language === 'hi'
              ? 'सारांश प्राप्त करने में समस्या आई।'
              : 'Could not generate summary right now.'),
        );
        setSummaryText(null);
      } else {
        setSummaryText(data.summary);
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        return;
      }
      setSummaryError(
        targetProfile.language === 'hi'
          ? 'सारांश सेवा से कनेक्ट नहीं हो सका। कृपया पुनः प्रयास करें।'
          : 'Could not connect to the summary service. Please retry.',
      );
      setSummaryText(null);
    } finally {
      if (!controller.signal.aborted) {
        setSummaryLoading(false);
      }
    }
  }, []);

  const fetchLiveAqi = useCallback(
    async (city: CityOption, targetLang: Language) => {
      setLiveAqiLoading(true);
      setLiveAqiError(null);

      try {
        const params = new URLSearchParams({
          lat: String(city.lat),
          lon: String(city.lon),
          city: city.name,
        });
        const response = await fetch(`/api/aqi?${params.toString()}`);
        const data = (await response.json()) as LiveAqiReading & { error?: string };

        if (!response.ok || typeof data.usAqi !== 'number') {
          setLiveAqiError(
            data.error ??
              (targetLang === 'hi'
                ? 'लाइव AQI लोड नहीं हो सका। आप नीचे स्वयं AQI (0–500) दर्ज कर सकते हैं।'
                : 'Live AQI could not be loaded. You can switch to Type AQI (0–500).'),
          );
          return null;
        }

        setLiveReading(data);
        setManualAqiText(String(data.usAqi));
        setAqiValidationError(null);
        setProfile((prev) => ({
          ...prev,
          aqi: data.usAqi,
          cityName: city.name,
          aqiSource: 'live',
        }));
        return data.usAqi;
      } catch {
        setLiveAqiError(
          targetLang === 'hi'
            ? 'Open-Meteo से संपर्क नहीं हो सका। कृपया पुनः प्रयास करें या AQI स्वयं दर्ज करें।'
            : 'Could not reach Open-Meteo right now. Please retry or type AQI manually.',
        );
        return null;
      } finally {
        setLiveAqiLoading(false);
      }
    },
    [],
  );

  // Initial load: fetch live AQI for New Delhi, then generate grounded Gemini summary
  const hasInitializedRef = useRef(false);
  useEffect(() => {
    if (hasInitializedRef.current) return;
    hasInitializedRef.current = true;

    void (async () => {
      const liveAqi = await fetchLiveAqi(DEFAULT_CITY, 'en');
      const initialProfile: UserProfileInput = {
        ...profile,
        aqi: liveAqi ?? profile.aqi,
        cityName: DEFAULT_CITY.name,
        aqiSource: liveAqi !== null ? 'live' : 'manual',
        language: 'en',
      };
      await fetchGeminiSummary(initialProfile);
    })();
  }, [fetchGeminiSummary, fetchLiveAqi, profile]);

  function handleToggleLanguage() {
    const nextLang: Language = language === 'en' ? 'hi' : 'en';
    setLanguage(nextLang);
    if (aqiValidationError) {
      const recheck = validateAqiInput(manualAqiText, nextLang);
      setAqiValidationError(recheck.ok ? null : (recheck.error ?? null));
    }
    const nextProfile: UserProfileInput = { ...profile, language: nextLang };
    void fetchGeminiSummary(nextProfile);
  }

  function handleChangeAqiSource(source: 'live' | 'manual') {
    setProfile((prev) => ({ ...prev, aqiSource: source }));
    if (source === 'live') {
      setAqiValidationError(null);
      void fetchLiveAqi(selectedCity, language);
    } else {
      const check = validateAqiInput(manualAqiText, language);
      setAqiValidationError(check.ok ? null : (check.error ?? null));
      if (check.ok && check.value !== undefined) {
        setProfile((prev) => ({
          ...prev,
          aqi: check.value!,
          aqiSource: 'manual',
        }));
      }
    }
  }

  async function handleSelectCity(city: CityOption) {
    setSelectedCity(city);
    setProfile((prev) => ({
      ...prev,
      cityName: city.name,
      aqiSource: 'live',
    }));
    const fetched = await fetchLiveAqi(city, language);
    if (fetched !== null) {
      void fetchGeminiSummary({
        ...profile,
        aqi: fetched,
        cityName: city.name,
        aqiSource: 'live',
        language,
      });
    }
  }

  function handleManualAqiChange(raw: string) {
    setManualAqiText(raw);
    const check = validateAqiInput(raw, language);
    if (!check.ok || check.value === undefined) {
      setAqiValidationError(check.error ?? 'Invalid AQI');
      return;
    }
    setAqiValidationError(null);
    setProfile((prev) => ({
      ...prev,
      aqi: check.value!,
      aqiSource: 'manual',
    }));
  }

  function handleToggleHousehold(member: HouseholdMember) {
    setProfile((prev) => {
      const exists = prev.household.includes(member);
      const nextHousehold = exists
        ? prev.household.filter((m) => m !== member)
        : [...prev.household, member];
      return { ...prev, household: nextHousehold };
    });
  }

  function handleChangeCommute(commute: CommuteMode) {
    setProfile((prev) => ({ ...prev, commute }));
  }

  function handleChangeCookingFuel(cookingFuel: CookingFuel) {
    setProfile((prev) => ({ ...prev, cookingFuel }));
  }

  function handleChangeWinterHeating(winterHeating: WinterHeating) {
    setProfile((prev) => ({ ...prev, winterHeating }));
  }

  function handleChangePurifier(hasPurifier: boolean) {
    setProfile((prev) => ({ ...prev, hasPurifier }));
  }

  function handleChangeOutdoorWork(outdoorWork: boolean) {
    setProfile((prev) => ({ ...prev, outdoorWork }));
  }

  function handleSubmitPlan() {
    if (profile.aqiSource === 'manual') {
      const check = validateAqiInput(manualAqiText, language);
      if (!check.ok || check.value === undefined) {
        setAqiValidationError(check.error ?? 'Invalid AQI');
        return;
      }
    }
    setMessages([]);
    setFollowUpError(null);
    void fetchGeminiSummary(effectiveProfile);
    const target = document.getElementById('aqi-status-heading');
    target?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  async function handleAskFollowUp(question: string) {
    const userMsg: FollowUpMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: question,
    };
    const nextHistory = [...messages, userMsg].slice(-6);
    setMessages((prev) => [...prev, userMsg]);
    setFollowUpSending(true);
    setFollowUpError(null);

    try {
      const response = await fetch('/api/followup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          profile: effectiveProfile,
          question,
          history: nextHistory.slice(0, -1).map((m) => ({
            role: m.role,
            text: m.text,
          })),
        }),
      });

      const data = (await response.json()) as { answer?: string; error?: string };
      if (!response.ok || !data.answer) {
        setFollowUpError(
          data.error ??
            (language === 'hi'
              ? 'उत्तर तैयार नहीं हो सका। कृपया पुनः प्रयास करें।'
              : 'Could not generate an answer right now. Please try again.'),
        );
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          text: data.answer!,
        },
      ]);
    } catch {
      setFollowUpError(
        language === 'hi'
          ? 'सहायक से कनेक्ट नहीं हो सका। कृपया पुनः प्रयास करें।'
          : 'Could not connect to the assistant right now. Please try again.',
      );
    } finally {
      setFollowUpSending(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#F7F8F7] pb-20 text-[#141B1A] md:pb-12">
      <Header
        language={language}
        strings={strings}
        onToggleLanguage={handleToggleLanguage}
      />

      <main
        id="main-content"
        className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 sm:pt-8 lg:px-8"
      >
        {/* Intro copy — concise, readable, zero clutter */}
        <div className="max-w-3xl">
          <h1 className="text-2xl font-bold tracking-tight text-[#141B1A] sm:text-3xl lg:text-4xl">
            {strings.heroTitle}
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-[#43504E] sm:text-base">
            {strings.heroSubtitle}
          </p>
        </div>

        {/* Main 2-column responsive workspace */}
        <div className="mt-6 grid grid-cols-1 items-start gap-6 lg:mt-8 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <ProfileForm
              profile={effectiveProfile}
              selectedCity={selectedCity}
              manualAqiText={manualAqiText}
              aqiValidationError={aqiValidationError}
              liveAqiLoading={liveAqiLoading}
              liveAqiError={liveAqiError}
              language={language}
              strings={strings}
              onChangeAqiSource={handleChangeAqiSource}
              onSelectCity={(city) => void handleSelectCity(city)}
              onRefreshLiveAqi={() => void handleSelectCity(selectedCity)}
              onManualAqiChange={handleManualAqiChange}
              onToggleHousehold={handleToggleHousehold}
              onChangeCommute={handleChangeCommute}
              onChangeCookingFuel={handleChangeCookingFuel}
              onChangeWinterHeating={handleChangeWinterHeating}
              onChangePurifier={handleChangePurifier}
              onChangeOutdoorWork={handleChangeOutdoorWork}
              onSubmitPlan={handleSubmitPlan}
            />
          </div>

          <div className="space-y-6 lg:col-span-7">
            <AqiStatusCard
              plan={plan}
              liveReading={liveReading}
              strings={strings}
            />

            <GeminiSummaryPanel
              summary={summaryText}
              loading={summaryLoading}
              error={summaryError}
              strings={strings}
              onRefresh={() => void fetchGeminiSummary(effectiveProfile)}
            />

            <ActionPlanGroups plan={plan} strings={strings} />

            <FollowUpPanel
              messages={messages}
              sending={followUpSending}
              error={followUpError}
              language={language}
              strings={strings}
              onAsk={handleAskFollowUp}
              onClear={() => {
                setMessages([]);
                setFollowUpError(null);
              }}
            />

            <MedicalDisclaimer strings={strings} />
          </div>
        </div>
      </main>

      <footer className="mx-auto mt-12 max-w-7xl border-t border-[#DCE2DF] px-4 py-6 text-xs text-[#52605E] sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <p>{strings.brand}</p>
          <p>{strings.footerSourceNote}</p>
        </div>
      </footer>

      <MobileBottomNav strings={strings} />
    </div>
  );
}
