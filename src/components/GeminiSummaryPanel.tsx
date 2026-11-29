import { RefreshCw } from 'lucide-react';
import type { UiStrings } from '../i18n/strings.ts';

interface GeminiSummaryPanelProps {
  summary: string | null;
  loading: boolean;
  error: string | null;
  strings: UiStrings;
  onRefresh: () => void;
}

export function GeminiSummaryPanel({
  summary,
  loading,
  error,
  strings,
  onRefresh,
}: GeminiSummaryPanelProps) {
  return (
    <section
      aria-labelledby="gemini-summary-heading"
      aria-live="polite"
      className="rounded-2xl border border-[#DCE2DF] bg-[#F1F6F5] p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2
            id="gemini-summary-heading"
            className="text-lg font-bold tracking-tight text-[#141B1A]"
          >
            {strings.summaryHeading}
          </h2>
          <p className="mt-0.5 text-xs text-[#43504E]">{strings.summarySubtitle}</p>
        </div>

        <button
          type="button"
          onClick={onRefresh}
          disabled={loading}
          className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-lg border border-[#C6D5D2] bg-white px-3.5 py-2 text-xs font-semibold text-[#0F5C58] hover:bg-[#EBF3F2] disabled:opacity-60 whitespace-nowrap"
        >
          <RefreshCw
            aria-hidden="true"
            className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`}
          />
          <span>{strings.summaryRefresh}</span>
        </button>
      </div>

      <div className="mt-4">
        {loading ? (
          <div className="space-y-2.5" role="status">
            <p className="text-xs font-medium text-[#0F5C58]">{strings.summaryLoading}</p>
            <div className="h-4 w-11/12 animate-pulse rounded bg-[#DCE8E6]" />
            <div className="h-4 w-10/12 animate-pulse rounded bg-[#DCE8E6]" />
            <div className="h-4 w-8/12 animate-pulse rounded bg-[#DCE8E6]" />
          </div>
        ) : error ? (
          <div
            role="alert"
            className="rounded-xl border border-[#EBC0C0] bg-white p-4 text-sm text-[#991B1B]"
          >
            <p>{error}</p>
            <button
              type="button"
              onClick={onRefresh}
              className="mt-3 inline-flex min-h-[40px] items-center rounded-lg bg-[#0F5C58] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#0B4643]"
            >
              {strings.summaryRetry}
            </button>
          </div>
        ) : summary ? (
          <div className="whitespace-pre-line text-sm leading-relaxed text-[#1B2624]">
            {summary}
          </div>
        ) : null}
      </div>
    </section>
  );
}
