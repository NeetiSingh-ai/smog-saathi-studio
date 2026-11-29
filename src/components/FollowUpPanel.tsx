import { useState, type FormEvent } from 'react';
import { Send } from 'lucide-react';
import {
  MAX_FOLLOWUP_LENGTH,
  validateFollowUpQuestion,
} from '../engine/validation.ts';
import type { Language } from '../engine/types.ts';
import type { UiStrings } from '../i18n/strings.ts';

export interface FollowUpMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
}

interface FollowUpPanelProps {
  messages: FollowUpMessage[];
  sending: boolean;
  error: string | null;
  language: Language;
  strings: UiStrings;
  onAsk: (question: string) => Promise<void>;
  onClear: () => void;
}

export function FollowUpPanel({
  messages,
  sending,
  error,
  language,
  strings,
  onAsk,
  onClear,
}: FollowUpPanelProps) {
  const [question, setQuestion] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);

  async function submitQuestion(text: string) {
    const check = validateFollowUpQuestion(text, language);
    if (!check.ok || !check.value) {
      setValidationError(check.error ?? 'Invalid question.');
      return;
    }

    setValidationError(null);
    setQuestion('');
    await onAsk(check.value);
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    void submitQuestion(question);
  }

  return (
    <section
      id="ask-plan"
      aria-labelledby="ask-plan-heading"
      className="rounded-2xl border border-[#DCE2DF] bg-white p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#E7ECEA] pb-4">
        <div>
          <h2
            id="ask-plan-heading"
            className="text-xl font-bold tracking-tight text-[#141B1A]"
          >
            {strings.askHeading}
          </h2>
          <p className="mt-1 text-sm text-[#43504E]">{strings.askSubtitle}</p>
        </div>

        {messages.length > 0 && (
          <button
            type="button"
            onClick={onClear}
            className="min-h-[40px] shrink-0 rounded-lg border border-[#CBD4D1] px-3 py-1.5 text-xs font-semibold text-[#43504E] hover:bg-[#F3F6F5] hover:text-[#141B1A] whitespace-nowrap"
          >
            {strings.askClear}
          </button>
        )}
      </div>

      {/* Suggested questions */}
      <div className="mt-4">
        <p className="text-xs font-medium text-[#52605E]">
          {strings.askSuggestedLabel}
        </p>
        <div className="mt-2 flex flex-wrap gap-2">
          {strings.askSuggestions.map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              disabled={sending}
              onClick={() => void submitQuestion(suggestion)}
              className="min-h-[40px] rounded-lg border border-[#D4DDD9] bg-[#F7F9F8] px-3 py-2 text-left text-xs font-medium text-[#1F2E2C] hover:border-[#0F5C58] hover:bg-[#EEF6F5] disabled:opacity-50"
            >
              {suggestion}
            </button>
          ))}
        </div>
      </div>

      {/* Conversation thread */}
      <div
        aria-live="polite"
        className="mt-5 space-y-4"
      >
        {messages.length === 0 ? (
          <p className="rounded-xl bg-[#F7F9F8] p-4 text-sm text-[#52605E]">
            {strings.askEmptyPrompt}
          </p>
        ) : (
          <ol className="space-y-3">
            {messages.map((msg) => (
              <li
                key={msg.id}
                className={`rounded-xl p-4 text-sm leading-relaxed ${
                  msg.role === 'user'
                    ? 'ml-4 bg-[#EEF6F5] text-[#141B1A] sm:ml-10'
                    : 'mr-4 border border-[#E2E8E5] bg-[#FAFBFB] text-[#1D2826] sm:mr-8'
                }`}
              >
                <p className="mb-1 text-xs font-semibold text-[#52605E]">
                  {msg.role === 'user'
                    ? language === 'hi'
                      ? 'आपका प्रश्न'
                      : 'Your question'
                    : strings.brand}
                </p>
                <p className="whitespace-pre-line">{msg.text}</p>
              </li>
            ))}
          </ol>
        )}

        {sending && (
          <p role="status" className="text-xs font-medium text-[#0F5C58]">
            {strings.askSending}
          </p>
        )}

        {error && (
          <p
            role="alert"
            className="rounded-xl border border-[#EBC0C0] bg-[#FDF1F1] p-3.5 text-sm text-[#991B1B]"
          >
            {error}
          </p>
        )}
      </div>

      {/* Question form */}
      <form onSubmit={handleSubmit} noValidate className="mt-5">
        <label
          htmlFor="followup-question-input"
          className="block text-sm font-semibold text-[#141B1A]"
        >
          {strings.askInputLabel}
        </label>
        <div className="mt-2 flex flex-col gap-2 sm:flex-row">
          <input
            id="followup-question-input"
            type="text"
            value={question}
            maxLength={MAX_FOLLOWUP_LENGTH + 20}
            onChange={(e) => {
              setQuestion(e.target.value);
              if (validationError) setValidationError(null);
            }}
            placeholder={strings.askPlaceholder}
            aria-invalid={validationError !== null}
            aria-describedby="followup-char-count followup-error"
            className={`min-h-[46px] flex-1 rounded-xl border px-3.5 py-2.5 text-sm text-[#141B1A] placeholder:text-[#758481] ${
              validationError
                ? 'border-[#B91C1C] bg-[#FDF5F5]'
                : 'border-[#CBD4D1] bg-white'
            }`}
          />
          <button
            type="submit"
            disabled={sending}
            className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[#0F5C58] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0B4643] disabled:opacity-60 whitespace-nowrap"
          >
            <Send aria-hidden="true" className="h-4 w-4" />
            <span>{strings.askSubmit}</span>
          </button>
        </div>

        <div className="mt-1.5 flex items-center justify-between gap-2 text-xs">
          <div>
            {validationError && (
              <p id="followup-error" role="alert" className="font-semibold text-[#B91C1C]">
                {validationError}
              </p>
            )}
          </div>
          <p
            id="followup-char-count"
            className={`font-mono tabular-nums ${
              question.length > MAX_FOLLOWUP_LENGTH ? 'font-semibold text-[#B91C1C]' : 'text-[#52605E]'
            }`}
          >
            {question.length}/{MAX_FOLLOWUP_LENGTH}
          </p>
        </div>
      </form>
    </section>
  );
}
