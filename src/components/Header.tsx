import type { Language } from '../engine/types.ts';
import type { UiStrings } from '../i18n/strings.ts';

interface HeaderProps {
  language: Language;
  strings: UiStrings;
  onToggleLanguage: () => void;
}

export function Header({ language, strings, onToggleLanguage }: HeaderProps) {
  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#0F5C58] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
      >
        {strings.skipToMain}
      </a>

      <header className="border-b border-[#DCE2DF] bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
          <a
            href="#main-content"
            className="shrink-0 whitespace-nowrap font-display text-xl font-bold tracking-tight text-[#141B1A]"
          >
            {strings.brand}
          </a>

          <nav
            aria-label={language === 'hi' ? 'मुख्य नेविगेशन' : 'Primary navigation'}
            className="hidden items-center gap-6 text-sm font-medium text-[#43504E] md:flex"
          >
            <a
              href="#household-setup"
              className="shrink-0 whitespace-nowrap py-2 underline-offset-4 hover:text-[#141B1A] hover:underline"
            >
              {strings.navPlanner}
            </a>
            <a
              href="#action-plan"
              className="shrink-0 whitespace-nowrap py-2 underline-offset-4 hover:text-[#141B1A] hover:underline"
            >
              {strings.navPlan}
            </a>
            <a
              href="#ask-plan"
              className="shrink-0 whitespace-nowrap py-2 underline-offset-4 hover:text-[#141B1A] hover:underline"
            >
              {strings.navAsk}
            </a>
            <a
              href="#medical-disclaimer"
              className="shrink-0 whitespace-nowrap py-2 underline-offset-4 hover:text-[#141B1A] hover:underline"
            >
              {strings.navDisclaimer}
            </a>
          </nav>

          <button
            type="button"
            onClick={onToggleLanguage}
            aria-label={
              language === 'hi'
                ? 'Switch interface language to English'
                : 'इंटरफ़ेस भाषा को हिन्दी में बदलें'
            }
            className="min-h-[44px] shrink-0 whitespace-nowrap rounded-lg bg-[#0F5C58] px-4 py-2 text-sm font-semibold text-white hover:bg-[#0B4643]"
          >
            {strings.switchLangLabel}
          </button>
        </div>
      </header>
    </>
  );
}
