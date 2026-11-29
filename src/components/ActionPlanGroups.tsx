import { useState } from 'react';
import type { ActionGroupKey, ActionPlan } from '../engine/types.ts';
import type { UiStrings } from '../i18n/strings.ts';

interface ActionPlanGroupsProps {
  plan: ActionPlan;
  strings: UiStrings;
}

const GROUP_ORDER: ActionGroupKey[] = ['routine', 'indoor', 'sustainable'];

export function ActionPlanGroups({ plan, strings }: ActionPlanGroupsProps) {
  const [activeFilter, setActiveFilter] = useState<'all' | ActionGroupKey>('all');

  const topThreeIds = new Set(plan.topThree.map((item) => item.id));
  const visibleGroups =
    activeFilter === 'all' ? GROUP_ORDER : GROUP_ORDER.filter((g) => g === activeFilter);

  return (
    <section
      id="action-plan"
      aria-labelledby="action-plan-heading"
      className="rounded-2xl border border-[#DCE2DF] bg-white p-5 sm:p-6"
    >
      <div className="flex flex-col gap-4 border-b border-[#E7ECEA] pb-5">
        <h2
          id="action-plan-heading"
          className="text-xl font-bold tracking-tight text-[#141B1A]"
        >
          {strings.planSectionHeading}
        </h2>

        <div
          role="tablist"
          aria-label={strings.planSectionHeading}
          className="flex flex-wrap gap-1.5 rounded-xl bg-[#EEF2F1] p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeFilter === 'all'}
            onClick={() => setActiveFilter('all')}
            className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap ${
              activeFilter === 'all'
                ? 'bg-white text-[#0F5C58] shadow-xs'
                : 'text-[#43504E] hover:text-[#141B1A]'
            }`}
          >
            {strings.allGroupsTab}
          </button>

          {GROUP_ORDER.map((groupKey) => (
            <button
              key={groupKey}
              type="button"
              role="tab"
              aria-selected={activeFilter === groupKey}
              onClick={() => setActiveFilter(groupKey)}
              className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap ${
                activeFilter === groupKey
                  ? 'bg-white text-[#0F5C58] shadow-xs'
                  : 'text-[#43504E] hover:text-[#141B1A]'
              }`}
            >
              {strings.groupTitles[groupKey]}
            </button>
          ))}
        </div>
      </div>

      <div className="divide-y divide-[#DCE2DF]">
        {visibleGroups.map((groupKey, groupIdx) => {
          const items = plan.groups[groupKey];
          const sectionNumber = String(
            GROUP_ORDER.indexOf(groupKey) + 1,
          ).padStart(2, '0');

          return (
            <div
              key={groupKey}
              className={groupIdx === 0 ? 'pt-6 pb-6' : 'py-6'}
            >
              <div>
                <h3 className="text-lg font-bold tracking-tight text-[#141B1A]">
                  {sectionNumber}. {strings.groupTitles[groupKey]}
                </h3>
                <p className="mt-1 text-sm text-[#43504E]">
                  {strings.groupDescriptions[groupKey]}
                </p>
              </div>

              <ol className="mt-5 divide-y divide-[#EDF1EF]">
                {items.map((item, idx) => {
                  const isTop = topThreeIds.has(item.id);
                  return (
                    <li
                      key={item.id}
                      className={idx === 0 ? 'pb-5' : 'py-5 last:pb-0'}
                    >
                      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                        <h4 className="text-base font-semibold leading-snug text-[#141B1A]">
                          {item.title}
                        </h4>
                        {isTop && (
                          <span className="text-xs font-semibold text-[#0F5C58]">
                            · {strings.topStepLabel}
                          </span>
                        )}
                      </div>

                      <dl className="mt-3 space-y-2.5 text-sm leading-relaxed">
                        <div className="grid grid-cols-1 gap-1 sm:grid-cols-12 sm:gap-3">
                          <dt className="font-semibold text-[#43504E] sm:col-span-3">
                            {strings.whyLabel}
                          </dt>
                          <dd className="text-[#25302E] sm:col-span-9">{item.why}</dd>
                        </div>

                        <div className="grid grid-cols-1 gap-1 sm:grid-cols-12 sm:gap-3">
                          <dt className="font-semibold text-[#0F5C58] sm:col-span-3">
                            {strings.directImpactLabel}
                          </dt>
                          <dd className="text-[#25302E] sm:col-span-9">
                            {item.directImpact}
                          </dd>
                        </div>
                      </dl>
                    </li>
                  );
                })}
              </ol>
            </div>
          );
        })}
      </div>
    </section>
  );
}
