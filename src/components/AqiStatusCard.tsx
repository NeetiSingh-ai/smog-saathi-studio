import { useState } from 'react';
import { AlertTriangle, ShieldAlert, Wind } from 'lucide-react';
import type { ActionPlan, AqiBand, LiveAqiReading } from '../engine/types.ts';
import type { UiStrings } from '../i18n/strings.ts';

interface AqiStatusCardProps {
  plan: ActionPlan;
  liveReading: LiveAqiReading | null;
  strings: UiStrings;
}

const BAND_TEXT_COLOR: Record<AqiBand, string> = {
  good: 'text-[#15803D]',
  moderate: 'text-[#925806]',
  usg: 'text-[#B53D0A]',
  unhealthy: 'text-[#B91C1C]',
  very_unhealthy: 'text-[#6B21A8]',
  hazardous: 'text-[#7F1D1D]',
};

const BAND_SURFACE: Record<AqiBand, string> = {
  good: 'bg-[#F0F7F2] border-[#C6DFCD]',
  moderate: 'bg-[#FCF8EC] border-[#E8D8A6]',
  usg: 'bg-[#FDF4EE] border-[#ECC8B2]',
  unhealthy: 'bg-[#FDF1F1] border-[#EBC0C0]',
  very_unhealthy: 'bg-[#F8F2FC] border-[#DCC3EB]',
  hazardous: 'bg-[#FBF0F0] border-[#DFB3B3]',
};

const HERO_IMAGE_PATH = '/src/assets/images/indian_home_clean_air_1795959190410.jpg';

export function AqiStatusCard({ plan, liveReading, strings }: AqiStatusCardProps) {
  const [imageError, setImageError] = useState(false);

  const effectiveColor = BAND_TEXT_COLOR[plan.effectiveBand];
  const effectiveSurface = BAND_SURFACE[plan.effectiveBand];
  const rawColor = BAND_TEXT_COLOR[plan.rawBand];

  const locationLabel =
    plan.input.aqiSource === 'live' && plan.input.cityName
      ? `${plan.input.cityName} · ${strings.sourceLive}`
      : strings.sourceManual;

  return (
    <section
      aria-labelledby="aqi-status-heading"
      aria-live="polite"
      className="overflow-hidden rounded-2xl border border-[#DCE2DF] bg-white"
    >
      <div className="grid grid-cols-1 items-stretch md:grid-cols-12">
        <div className="flex flex-col justify-between p-5 sm:p-6 md:col-span-7">
          <div>
            <p className="text-xs font-medium text-[#52605E]">{locationLabel}</p>
            <h2
              id="aqi-status-heading"
              className="mt-1 text-lg font-semibold text-[#141B1A]"
            >
              {strings.aqiStatusHeading}
            </h2>

            <div className="mt-4 flex flex-wrap items-baseline gap-x-5 gap-y-2">
              <div className="flex items-baseline gap-2">
                <span
                  className={`font-mono text-5xl font-semibold tracking-tight tabular-nums ${effectiveColor}`}
                >
                  {plan.input.aqi}
                </span>
                <span className="text-sm font-medium text-[#43504E]">
                  {strings.usAqiLabel}
                </span>
              </div>

              <div className="text-sm text-[#43504E]">
                <span className="text-[#52605E]">{strings.rawBandLabel}: </span>
                <span className={`font-semibold ${rawColor}`}>
                  {plan.rawBandMeta.label}
                </span>
                <span aria-hidden="true" className="mx-1.5 text-[#9AA6A3]">
                  ·
                </span>
                <span className="font-mono text-xs tabular-nums text-[#52605E]">
                  {plan.rawBandMeta.rangeLabel}
                </span>
              </div>
            </div>

            {plan.input.aqiSource === 'live' &&
              liveReading &&
              (liveReading.pm25 !== null || liveReading.pm10 !== null) && (
                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#52605E]">
                  {liveReading.pm25 !== null && (
                    <span className="font-mono tabular-nums">
                      {strings.pm25Label}: {liveReading.pm25} µg/m³
                    </span>
                  )}
                  {liveReading.pm25 !== null && liveReading.pm10 !== null && (
                    <span aria-hidden="true">·</span>
                  )}
                  {liveReading.pm10 !== null && (
                    <span className="font-mono tabular-nums">
                      {strings.pm10Label}: {liveReading.pm10} µg/m³
                    </span>
                  )}
                </div>
              )}
          </div>

          <div className={`mt-5 rounded-xl border p-4 ${effectiveSurface}`}>
            <div className="flex items-start gap-3">
              {plan.escalatedForSensitivity || plan.effectiveBand === 'hazardous' ? (
                <ShieldAlert
                  aria-hidden="true"
                  className={`mt-0.5 h-5 w-5 shrink-0 ${effectiveColor}`}
                />
              ) : (
                <AlertTriangle
                  aria-hidden="true"
                  className={`mt-0.5 h-5 w-5 shrink-0 ${effectiveColor}`}
                />
              )}
              <div className="min-w-0">
                <p className="text-xs font-medium text-[#43504E]">
                  {strings.effectiveBandLabel}
                </p>
                <p className={`mt-0.5 text-base font-bold ${effectiveColor}`}>
                  {plan.effectiveBandMeta.label} ({plan.effectiveBandMeta.rangeLabel})
                </p>
                <p className="mt-1 text-sm leading-relaxed text-[#25302E]">
                  {plan.escalatedForSensitivity
                    ? strings.escalatedBannerBody
                    : plan.isSensitiveHousehold && plan.rawBand === 'hazardous'
                      ? strings.maxCautionNote
                      : plan.effectiveBandMeta.shortGuidance}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative min-h-[180px] bg-[#E8EEEC] md:col-span-5 md:min-h-full">
          {!imageError ? (
            <img
              src={HERO_IMAGE_PATH}
              alt={strings.heroImageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full min-h-[180px] flex-col items-center justify-center bg-gradient-to-br from-[#E7F0EE] to-[#D4E2DF] p-6 text-center text-[#0F5C58]">
              <Wind aria-hidden="true" className="h-8 w-8" />
              <p className="mt-2 font-display text-sm font-semibold">
                {strings.brand}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
