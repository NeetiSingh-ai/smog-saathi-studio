import { Stethoscope } from 'lucide-react';
import type { UiStrings } from '../i18n/strings.ts';

interface MedicalDisclaimerProps {
  strings: UiStrings;
}

export function MedicalDisclaimer({ strings }: MedicalDisclaimerProps) {
  return (
    <aside
      id="medical-disclaimer"
      aria-labelledby="medical-disclaimer-heading"
      className="rounded-2xl border border-[#DCE2DF] bg-[#F4F6F5] p-5 sm:p-6"
    >
      <div className="flex items-start gap-3.5">
        <Stethoscope
          aria-hidden="true"
          className="mt-0.5 h-5 w-5 shrink-0 text-[#0F5C58]"
        />
        <div className="space-y-2">
          <h2
            id="medical-disclaimer-heading"
            className="text-base font-bold text-[#141B1A]"
          >
            {strings.disclaimerHeading}
          </h2>
          <p className="text-sm leading-relaxed text-[#2F3B39]">
            {strings.disclaimerBody}
          </p>
          <p className="text-sm font-medium leading-relaxed text-[#141B1A]">
            {strings.disclaimerEmergency}
          </p>
        </div>
      </div>
    </aside>
  );
}
