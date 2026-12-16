import { Plus, Sun } from 'lucide-react';
import { NavigationSection } from '../types/solar';

interface TopHeaderProps {
  activeSection: NavigationSection;
  installationName: string;
  city: string;
  activeScenarioTitle: string | null;
  onQuickLogCleaning: () => void;
}

const SECTION_TITLES: Record<NavigationSection, string> = {
  overview: 'Overview',
  profile: 'Installation Profile',
  environment: 'Environmental Conditions',
  assessment: 'Cleaning Assessment',
  history: 'Cleaning History',
};

export function TopHeader({
  activeSection,
  installationName,
  city,
  activeScenarioTitle,
  onQuickLogCleaning,
}: TopHeaderProps) {
  return (
    <header className="flex h-16 shrink-0 items-center justify-between gap-4 border-b border-neutral-200 bg-white px-4 sm:px-6 lg:px-8">
      <div className="flex min-w-0 items-center gap-3">
        {/* Mobile brand icon */}
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#144332] text-white lg:hidden">
          <Sun className="h-4 w-4" aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-xs text-neutral-500">
            <span className="truncate">{installationName || 'Solar Array'}</span>
            <span aria-hidden="true">/</span>
            <span className="whitespace-nowrap shrink-0">{city}, PK</span>
            {activeScenarioTitle && (
              <>
                <span aria-hidden="true" className="hidden sm:inline">·</span>
                <span className="hidden truncate text-[#144332] sm:inline">
                  Scenario: {activeScenarioTitle}
                </span>
              </>
            )}
          </div>
          <h1 className="truncate text-base font-semibold text-neutral-900 sm:text-lg">
            {SECTION_TITLES[activeSection]}
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-3 shrink-0">
        <button
          type="button"
          onClick={onQuickLogCleaning}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#144332] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#1a563f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#144332] transition-colors whitespace-nowrap shrink-0"
        >
          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Log Cleaning</span>
        </button>
      </div>
    </header>
  );
}
