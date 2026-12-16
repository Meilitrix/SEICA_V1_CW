import {
  Activity,
  Building2,
  CloudRain,
  History,
  LayoutDashboard,
  Sun,
} from 'lucide-react';
import { InstallationProfile, NavigationSection } from '../types/solar';

interface NavItem {
  id: NavigationSection;
  label: string;
  shortLabel: string;
  icon: typeof LayoutDashboard;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'overview', label: 'Overview', shortLabel: 'Overview', icon: LayoutDashboard },
  { id: 'profile', label: 'Installation Profile', shortLabel: 'Profile', icon: Building2 },
  { id: 'environment', label: 'Environmental Conditions', shortLabel: 'Weather', icon: CloudRain },
  { id: 'assessment', label: 'Cleaning Assessment', shortLabel: 'Assessment', icon: Activity },
  { id: 'history', label: 'Cleaning History', shortLabel: 'History', icon: History },
];

interface SidebarNavProps {
  activeSection: NavigationSection;
  onNavigate: (section: NavigationSection) => void;
  profile: InstallationProfile;
  daysSinceCleaning: number | null;
}

export function SidebarNav({
  activeSection,
  onNavigate,
  profile,
  daysSinceCleaning,
}: SidebarNavProps) {
  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:shrink-0 lg:flex-col lg:border-r lg:border-neutral-200 lg:bg-white">
        <div className="flex h-16 items-center gap-2.5 border-b border-neutral-200 px-5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#144332] text-white">
            <Sun className="h-4 w-4" aria-hidden="true" />
          </div>
          <span className="font-display text-base font-bold tracking-tight text-neutral-900 whitespace-nowrap">
            ClearWatt
          </span>
        </div>

        <nav className="flex-1 space-y-1 px-3 py-4" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#144332] whitespace-nowrap ${
                  isActive
                    ? 'bg-[#f2f9f5] text-[#144332]'
                    : 'text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900'
                }`}
              >
                <Icon
                  className={`h-4 w-4 shrink-0 ${
                    isActive ? 'text-[#144332]' : 'text-neutral-400'
                  }`}
                  aria-hidden="true"
                />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Active Installation Summary Footer in Sidebar */}
        <div className="border-t border-neutral-200 p-4">
          <div className="text-xs text-neutral-500">Active site</div>
          <p className="mt-0.5 truncate text-sm font-semibold text-neutral-900">
            {profile.installationName || 'Unnamed Installation'}
          </p>
          <div className="mt-1 flex items-center gap-1.5 text-xs text-neutral-600">
            <span>{profile.city}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{profile.systemCapacityKw} kW</span>
          </div>
          <div className="mt-2 border-t border-neutral-100 pt-2 text-xs text-neutral-500 font-mono tabular-nums">
            {daysSinceCleaning !== null
              ? `${daysSinceCleaning} ${daysSinceCleaning === 1 ? 'day' : 'days'} since wash`
              : 'Cleaning date needed'}
          </div>
        </div>
      </aside>

      {/* Mobile Compact Bottom Navigation (<= 10% viewport height) */}
      <nav
        className="fixed inset-x-0 bottom-0 z-30 flex h-14 items-center justify-around border-t border-neutral-200 bg-white/95 backdrop-blur-sm lg:hidden"
        aria-label="Mobile navigation"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`flex h-full min-w-[56px] flex-1 flex-col items-center justify-center gap-0.5 px-1 text-[11px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-[#144332] ${
                isActive ? 'text-[#144332]' : 'text-neutral-500 hover:text-neutral-900'
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="truncate whitespace-nowrap">{item.shortLabel}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
