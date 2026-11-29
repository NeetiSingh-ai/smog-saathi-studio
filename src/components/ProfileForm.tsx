import { useState, type FormEvent } from 'react';
import { RefreshCw, Search } from 'lucide-react';
import { INDIAN_CITIES } from '../engine/cities.ts';
import type {
  CityOption,
  CommuteMode,
  CookingFuel,
  HouseholdMember,
  Language,
  UserProfileInput,
  WinterHeating,
} from '../engine/types.ts';
import type { UiStrings } from '../i18n/strings.ts';

interface ProfileFormProps {
  profile: UserProfileInput;
  selectedCity: CityOption;
  manualAqiText: string;
  aqiValidationError: string | null;
  liveAqiLoading: boolean;
  liveAqiError: string | null;
  language: Language;
  strings: UiStrings;
  onChangeAqiSource: (source: 'live' | 'manual') => void;
  onSelectCity: (city: CityOption) => void;
  onRefreshLiveAqi: () => void;
  onManualAqiChange: (raw: string) => void;
  onToggleHousehold: (member: HouseholdMember) => void;
  onChangeCommute: (commute: CommuteMode) => void;
  onChangeCookingFuel: (fuel: CookingFuel) => void;
  onChangeWinterHeating: (heating: WinterHeating) => void;
  onChangePurifier: (hasPurifier: boolean) => void;
  onChangeOutdoorWork: (outdoorWork: boolean) => void;
  onSubmitPlan: () => void;
}

const HOUSEHOLD_KEYS: HouseholdMember[] = [
  'children',
  'elderly',
  'respiratory_heart',
  'pregnant',
];

const COMMUTE_KEYS: CommuteMode[] = [
  'walk',
  'cycle',
  'two_wheeler',
  'car',
  'public_transport',
  'wfh',
];

const COOKING_KEYS: CookingFuel[] = ['lpg', 'png', 'induction', 'biomass'];

const HEATING_KEYS: WinterHeating[] = ['none', 'electric', 'gas', 'wood_coal'];

export function ProfileForm({
  profile,
  selectedCity,
  manualAqiText,
  aqiValidationError,
  liveAqiLoading,
  liveAqiError,
  language,
  strings,
  onChangeAqiSource,
  onSelectCity,
  onRefreshLiveAqi,
  onManualAqiChange,
  onToggleHousehold,
  onChangeCommute,
  onChangeCookingFuel,
  onChangeWinterHeating,
  onChangePurifier,
  onChangeOutdoorWork,
  onSubmitPlan,
}: ProfileFormProps) {
  const [citySearchQuery, setCitySearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<CityOption[]>([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  async function handleCitySearch() {
    const trimmed = citySearchQuery.trim();
    if (trimmed.length < 2) {
      setSearchError(
        language === 'hi'
          ? 'कम से कम 2 अक्षर लिखें।'
          : 'Enter at least 2 letters to search.',
      );
      return;
    }

    setSearchLoading(true);
    setSearchError(null);
    setHasSearched(true);

    try {
      const response = await fetch(`/api/cities?q=${encodeURIComponent(trimmed)}`);
      const data = (await response.json()) as {
        results?: CityOption[];
        error?: string;
      };
      if (!response.ok) {
        setSearchError(data.error ?? strings.cityNoResults);
        setSearchResults([]);
      } else {
        setSearchResults(data.results ?? []);
      }
    } catch {
      setSearchError(strings.cityNoResults);
      setSearchResults([]);
    } finally {
      setSearchLoading(false);
    }
  }

  function handleFormSubmit(e: FormEvent) {
    e.preventDefault();
    onSubmitPlan();
  }

  return (
    <section
      id="household-setup"
      aria-labelledby="household-setup-heading"
      className="rounded-2xl border border-[#DCE2DF] bg-white p-5 sm:p-6"
    >
      <div className="border-b border-[#E7ECEA] pb-4">
        <h2
          id="household-setup-heading"
          className="text-xl font-bold tracking-tight text-[#141B1A]"
        >
          {strings.formHeading}
        </h2>
        <p className="mt-1 text-sm text-[#43504E]">{strings.formSubtitle}</p>
      </div>

      <form onSubmit={handleFormSubmit} noValidate className="mt-5 space-y-6">
        {/* AQI Mode Switcher */}
        <fieldset>
          <legend className="text-sm font-semibold text-[#141B1A]">
            {strings.aqiModeLegend}
          </legend>
          <div className="mt-2 grid grid-cols-2 gap-1.5 rounded-xl bg-[#EEF2F1] p-1">
            <button
              type="button"
              onClick={() => onChangeAqiSource('live')}
              aria-pressed={profile.aqiSource === 'live'}
              className={`min-h-[44px] rounded-lg px-3 py-2 text-sm font-semibold whitespace-nowrap ${
                profile.aqiSource === 'live'
                  ? 'bg-white text-[#0F5C58] shadow-xs'
                  : 'text-[#43504E] hover:text-[#141B1A]'
              }`}
            >
              {strings.aqiModeLive}
            </button>
            <button
              type="button"
              onClick={() => onChangeAqiSource('manual')}
              aria-pressed={profile.aqiSource === 'manual'}
              className={`min-h-[44px] rounded-lg px-3 py-2 text-sm font-semibold whitespace-nowrap ${
                profile.aqiSource === 'manual'
                  ? 'bg-white text-[#0F5C58] shadow-xs'
                  : 'text-[#43504E] hover:text-[#141B1A]'
              }`}
            >
              {strings.aqiModeManual}
            </button>
          </div>
        </fieldset>

        {/* Live City AQI OR Manual AQI */}
        {profile.aqiSource === 'live' ? (
          <div className="space-y-4">
            <div>
              <label
                htmlFor="city-select"
                className="block text-sm font-semibold text-[#141B1A]"
              >
                {strings.citySelectLabel}
              </label>
              <div className="mt-1.5 flex gap-2">
                <select
                  id="city-select"
                  value={
                    INDIAN_CITIES.some((c) => c.id === selectedCity.id)
                      ? selectedCity.id
                      : '__custom__'
                  }
                  onChange={(e) => {
                    const found = INDIAN_CITIES.find((c) => c.id === e.target.value);
                    if (found) onSelectCity(found);
                  }}
                  className="min-h-[44px] w-full rounded-lg border border-[#CBD4D1] bg-white px-3 py-2 text-sm text-[#141B1A]"
                >
                  {!INDIAN_CITIES.some((c) => c.id === selectedCity.id) && (
                    <option value="__custom__">
                      {selectedCity.name} ({selectedCity.state})
                    </option>
                  )}
                  {INDIAN_CITIES.map((city) => (
                    <option key={city.id} value={city.id}>
                      {language === 'hi'
                        ? `${city.nameHi} (${city.name})`
                        : `${city.name}, ${city.state}`}
                    </option>
                  ))}
                </select>

                <button
                  type="button"
                  onClick={onRefreshLiveAqi}
                  disabled={liveAqiLoading}
                  aria-label={strings.refreshAqi}
                  className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-lg border border-[#CBD4D1] bg-[#F7F8F7] px-3 text-[#141B1A] hover:bg-[#EBF0EE] disabled:opacity-60"
                >
                  <RefreshCw
                    aria-hidden="true"
                    className={`h-4 w-4 ${liveAqiLoading ? 'animate-spin' : ''}`}
                  />
                </button>
              </div>
            </div>

            <div>
              <label
                htmlFor="city-search-input"
                className="block text-xs font-medium text-[#43504E]"
              >
                {strings.citySearchLabel}
              </label>
              <div className="mt-1.5 flex gap-2">
                <input
                  id="city-search-input"
                  type="text"
                  value={citySearchQuery}
                  onChange={(e) => setCitySearchQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      void handleCitySearch();
                    }
                  }}
                  placeholder={strings.citySearchPlaceholder}
                  className="min-h-[44px] w-full rounded-lg border border-[#CBD4D1] bg-white px-3 py-2 text-sm text-[#141B1A] placeholder:text-[#758481]"
                />
                <button
                  type="button"
                  onClick={() => void handleCitySearch()}
                  disabled={searchLoading}
                  className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-lg border border-[#0F5C58] bg-white px-3.5 py-2 text-sm font-semibold text-[#0F5C58] hover:bg-[#EEF6F5] disabled:opacity-60 whitespace-nowrap"
                >
                  <Search aria-hidden="true" className="h-4 w-4" />
                  <span>{searchLoading ? strings.citySearching : strings.citySearchButton}</span>
                </button>
              </div>

              {searchError && (
                <p role="alert" className="mt-2 text-xs font-medium text-[#B91C1C]">
                  {searchError}
                </p>
              )}

              {hasSearched && !searchLoading && !searchError && searchResults.length === 0 && (
                <p className="mt-2 text-xs text-[#52605E]">{strings.cityNoResults}</p>
              )}

              {searchResults.length > 0 && (
                <ul
                  aria-label="Matching Indian cities"
                  className="mt-2 divide-y divide-[#E7ECEA] rounded-lg border border-[#DCE2DF] bg-[#FAFBFB]"
                >
                  {searchResults.map((city) => (
                    <li key={city.id}>
                      <button
                        type="button"
                        onClick={() => {
                          onSelectCity(city);
                          setSearchResults([]);
                          setHasSearched(false);
                          setCitySearchQuery('');
                        }}
                        className="flex min-h-[44px] w-full items-center justify-between px-3 py-2 text-left text-sm text-[#141B1A] hover:bg-[#EEF6F5]"
                      >
                        <span className="font-medium">{city.name}</span>
                        <span className="text-xs text-[#52605E]">{city.state}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {liveAqiLoading && (
              <p aria-live="polite" className="text-xs font-medium text-[#0F5C58]">
                {strings.fetchingAqi}
              </p>
            )}

            {liveAqiError && (
              <p
                role="alert"
                className="rounded-lg border border-[#EBC0C0] bg-[#FDF1F1] px-3 py-2.5 text-xs font-medium text-[#991B1B]"
              >
                {liveAqiError}
              </p>
            )}
          </div>
        ) : (
          <div>
            <label
              htmlFor="manual-aqi-input"
              className="block text-sm font-semibold text-[#141B1A]"
            >
              {strings.manualAqiLabel}
            </label>
            <input
              id="manual-aqi-input"
              type="number"
              inputMode="numeric"
              min={0}
              max={500}
              step={1}
              value={manualAqiText}
              onChange={(e) => onManualAqiChange(e.target.value)}
              aria-invalid={aqiValidationError !== null}
              aria-describedby="manual-aqi-hint manual-aqi-error"
              className={`mt-1.5 min-h-[44px] w-full rounded-lg border px-3 py-2 font-mono text-base tabular-nums text-[#141B1A] ${
                aqiValidationError
                  ? 'border-[#B91C1C] bg-[#FDF5F5]'
                  : 'border-[#CBD4D1] bg-white'
              }`}
            />
            {aqiValidationError && (
              <p
                id="manual-aqi-error"
                role="alert"
                className="mt-1.5 text-xs font-semibold text-[#B91C1C]"
              >
                {aqiValidationError}
              </p>
            )}
            <p id="manual-aqi-hint" className="mt-1.5 text-xs leading-relaxed text-[#52605E]">
              {strings.manualAqiHint}
            </p>
          </div>
        )}

        {/* Household Sensitivity Checkboxes */}
        <fieldset className="border-t border-[#E7ECEA] pt-5">
          <legend className="text-sm font-semibold text-[#141B1A]">
            {strings.householdLegend}
          </legend>
          <p className="mt-1 text-xs leading-relaxed text-[#52605E]">
            {strings.householdHint}
          </p>
          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {HOUSEHOLD_KEYS.map((member) => {
              const checked = profile.household.includes(member);
              const opt = strings.householdOptions[member];
              const inputId = `household-${member}`;
              return (
                <label
                  key={member}
                  htmlFor={inputId}
                  className={`flex min-h-[52px] cursor-pointer items-start gap-3 rounded-xl border p-3 ${
                    checked
                      ? 'border-[#0F5C58] bg-[#EFF7F6]'
                      : 'border-[#DCE2DF] bg-white hover:bg-[#F7F9F8]'
                  }`}
                >
                  <input
                    id={inputId}
                    type="checkbox"
                    checked={checked}
                    onChange={() => onToggleHousehold(member)}
                    className="mt-0.5 h-5 w-5 shrink-0 accent-[#0F5C58]"
                  />
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-[#141B1A]">
                      {opt.label}
                    </span>
                    <span className="block text-xs text-[#52605E]">{opt.note}</span>
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>

        {/* Commute */}
        <fieldset className="border-t border-[#E7ECEA] pt-5">
          <legend className="text-sm font-semibold text-[#141B1A]">
            {strings.commuteLegend}
          </legend>
          <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {COMMUTE_KEYS.map((mode) => {
              const active = profile.commute === mode;
              const id = `commute-${mode}`;
              return (
                <label
                  key={mode}
                  htmlFor={id}
                  className={`flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium ${
                    active
                      ? 'border-[#0F5C58] bg-[#EFF7F6] text-[#0B4643]'
                      : 'border-[#DCE2DF] bg-white text-[#25302E] hover:bg-[#F7F9F8]'
                  }`}
                >
                  <input
                    id={id}
                    type="radio"
                    name="commute"
                    value={mode}
                    checked={active}
                    onChange={() => onChangeCommute(mode)}
                    className="h-4 w-4 shrink-0 accent-[#0F5C58]"
                  />
                  <span className="truncate">{strings.commuteOptions[mode]}</span>
                </label>
              );
            })}
          </div>
        </fieldset>

        {/* Cooking Fuel */}
        <fieldset className="border-t border-[#E7ECEA] pt-5">
          <legend className="text-sm font-semibold text-[#141B1A]">
            {strings.cookingLegend}
          </legend>
          <div className="mt-2.5 grid grid-cols-2 gap-2">
            {COOKING_KEYS.map((fuel) => {
              const active = profile.cookingFuel === fuel;
              const id = `cooking-${fuel}`;
              return (
                <label
                  key={fuel}
                  htmlFor={id}
                  className={`flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium ${
                    active
                      ? 'border-[#0F5C58] bg-[#EFF7F6] text-[#0B4643]'
                      : 'border-[#DCE2DF] bg-white text-[#25302E] hover:bg-[#F7F9F8]'
                  }`}
                >
                  <input
                    id={id}
                    type="radio"
                    name="cookingFuel"
                    value={fuel}
                    checked={active}
                    onChange={() => onChangeCookingFuel(fuel)}
                    className="h-4 w-4 shrink-0 accent-[#0F5C58]"
                  />
                  <span className="truncate">{strings.cookingOptions[fuel]}</span>
                </label>
              );
            })}
          </div>
        </fieldset>

        {/* Winter Heating */}
        <fieldset className="border-t border-[#E7ECEA] pt-5">
          <legend className="text-sm font-semibold text-[#141B1A]">
            {strings.heatingLegend}
          </legend>
          <div className="mt-2.5 grid grid-cols-2 gap-2">
            {HEATING_KEYS.map((heating) => {
              const active = profile.winterHeating === heating;
              const id = `heating-${heating}`;
              return (
                <label
                  key={heating}
                  htmlFor={id}
                  className={`flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium ${
                    active
                      ? 'border-[#0F5C58] bg-[#EFF7F6] text-[#0B4643]'
                      : 'border-[#DCE2DF] bg-white text-[#25302E] hover:bg-[#F7F9F8]'
                  }`}
                >
                  <input
                    id={id}
                    type="radio"
                    name="winterHeating"
                    value={heating}
                    checked={active}
                    onChange={() => onChangeWinterHeating(heating)}
                    className="h-4 w-4 shrink-0 accent-[#0F5C58]"
                  />
                  <span className="truncate">{strings.heatingOptions[heating]}</span>
                </label>
              );
            })}
          </div>
        </fieldset>

        {/* Purifier & Outdoor Work */}
        <div className="grid grid-cols-1 gap-5 border-t border-[#E7ECEA] pt-5 sm:grid-cols-2">
          <fieldset>
            <legend className="text-sm font-semibold text-[#141B1A]">
              {strings.purifierLegend}
            </legend>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {[
                { val: true, label: strings.yes, id: 'purifier-yes' },
                { val: false, label: strings.no, id: 'purifier-no' },
              ].map((opt) => (
                <label
                  key={opt.id}
                  htmlFor={opt.id}
                  className={`flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium ${
                    profile.hasPurifier === opt.val
                      ? 'border-[#0F5C58] bg-[#EFF7F6] text-[#0B4643]'
                      : 'border-[#DCE2DF] bg-white text-[#25302E] hover:bg-[#F7F9F8]'
                  }`}
                >
                  <input
                    id={opt.id}
                    type="radio"
                    name="hasPurifier"
                    checked={profile.hasPurifier === opt.val}
                    onChange={() => onChangePurifier(opt.val)}
                    className="h-4 w-4 accent-[#0F5C58]"
                  />
                  <span>{opt.label}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="text-sm font-semibold text-[#141B1A]">
              {strings.outdoorWorkLegend}
            </legend>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {[
                { val: true, label: strings.yes, id: 'outdoor-yes' },
                { val: false, label: strings.no, id: 'outdoor-no' },
              ].map((opt) => (
                <label
                  key={opt.id}
                  htmlFor={opt.id}
                  className={`flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium ${
                    profile.outdoorWork === opt.val
                      ? 'border-[#0F5C58] bg-[#EFF7F6] text-[#0B4643]'
                      : 'border-[#DCE2DF] bg-white text-[#25302E] hover:bg-[#F7F9F8]'
                  }`}
                >
                  <input
                    id={opt.id}
                    type="radio"
                    name="outdoorWork"
                    checked={profile.outdoorWork === opt.val}
                    onChange={() => onChangeOutdoorWork(opt.val)}
                    className="h-4 w-4 accent-[#0F5C58]"
                  />
                  <span>{opt.label}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>

        <button
          type="submit"
          disabled={aqiValidationError !== null}
          className="min-h-[48px] w-full rounded-xl bg-[#0F5C58] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0B4643] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {strings.updatePlanCta}
        </button>
      </form>
    </section>
  );
}
