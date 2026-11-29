import { ClipboardList, MessageSquareText, SlidersHorizontal } from 'lucide-react';
import type { UiStrings } from '../i18n/strings.ts';

interface MobileBottomNavProps {
  strings: UiStrings;
}

export function MobileBottomNav({ strings }: MobileBottomNavProps) {
  return (
    <nav
      aria-label="Quick section jump"
      className="fixed right-0 bottom-0 left-0 z-40 border-t border-[#DCE2DF] bg-white/95 backdrop-blur-md md:hidden"
    >
      <div className="grid h-14 grid-cols-3 items-center">
        <a
          href="#household-setup"
          className="flex min-h-[44px] flex-col items-center justify-center gap-0.5 text-xs font-medium text-[#2F3B39] hover:text-[#0F5C58]"
        >
          <SlidersHorizontal aria-hidden="true" className="h-5 w-5" />
          <span className="whitespace-nowrap">{strings.mobileNavSetup}</span>
        </a>
        <a
          href="#action-plan"
          className="flex min-h-[44px] flex-col items-center justify-center gap-0.5 text-xs font-medium text-[#2F3B39] hover:text-[#0F5C58]"
        >
          <ClipboardList aria-hidden="true" className="h-5 w-5" />
          <span className="whitespace-nowrap">{strings.mobileNavPlan}</span>
        </a>
        <a
          href="#ask-plan"
          className="flex min-h-[44px] flex-col items-center justify-center gap-0.5 text-xs font-medium text-[#2F3B39] hover:text-[#0F5C58]"
        >
          <MessageSquareText aria-hidden="true" className="h-5 w-5" />
          <span className="whitespace-nowrap">{strings.mobileNavAsk}</span>
        </a>
      </div>
    </nav>
  );
}
