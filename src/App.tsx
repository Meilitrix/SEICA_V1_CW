import { useMemo, useState } from 'react';
import { calculateCleaningAssessment } from './calculations/cleaningAssessment';
import { SidebarNav } from './components/SidebarNav';
import { TopHeader } from './components/TopHeader';
import { getCityDemonstrationProfile } from './data/pakistanCities';
import {
  INITIAL_CLEANING_HISTORY,
  INITIAL_ENVIRONMENTAL_CONDITIONS,
  INITIAL_INSTALLATION_PROFILE,
  SAMPLE_SCENARIOS,
} from './data/sampleScenarios';
import { DEFAULT_ASSESSMENT_THRESHOLDS } from './data/thresholds';
import { CleaningAssessmentPage } from './pages/CleaningAssessmentPage';
import { CleaningHistoryPage } from './pages/CleaningHistoryPage';
import { EnvironmentalConditionsPage } from './pages/EnvironmentalConditionsPage';
import { InstallationProfilePage } from './pages/InstallationProfilePage';
import { OverviewPage } from './pages/OverviewPage';
import {
  CleaningEvent,
  EnvironmentalConditions,
  InstallationProfile,
  NavigationSection,
  SampleScenario,
} from './types/solar';

export default function App() {
  const [activeSection, setActiveSection] = useState<NavigationSection>('overview');
  const [profile, setProfile] = useState<InstallationProfile>(INITIAL_INSTALLATION_PROFILE);
  const [environment, setEnvironment] = useState<EnvironmentalConditions>(
    INITIAL_ENVIRONMENTAL_CONDITIONS
  );
  const [history, setHistory] = useState<CleaningEvent[]>(INITIAL_CLEANING_HISTORY);
  const [activeScenarioId, setActiveScenarioId] = useState<string | null>(null);

  const assessment = useMemo(
    () =>
      calculateCleaningAssessment(
        { profile, environment },
        DEFAULT_ASSESSMENT_THRESHOLDS
      ),
    [profile, environment]
  );

  const activeScenarioTitle = useMemo(() => {
    if (!activeScenarioId) return null;
    return SAMPLE_SCENARIOS.find((s) => s.id === activeScenarioId)?.shortLabel ?? null;
  }, [activeScenarioId]);

  const handleNavigate = (section: NavigationSection) => {
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveProfile = (
    updated: InstallationProfile,
    syncCityEnvironment: boolean
  ) => {
    setProfile(updated);
    setActiveScenarioId(null);

    if (syncCityEnvironment) {
      const cityPreset = getCityDemonstrationProfile(updated.city);
      setEnvironment({
        aqi: cityPreset.defaultAqi,
        recentRainfallMm: cityPreset.defaultRainfallMm,
        weatherCondition: cityPreset.defaultWeather,
        updatedAt: `Demonstration baseline · ${cityPreset.city}`,
        dataSourceLabel: `DEMONSTRATION DATA · ${cityPreset.city} representative profile`,
        isDemonstrationData: true,
      });
    }
  };

  const handleUpdateEnvironment = (updated: EnvironmentalConditions) => {
    setEnvironment(updated);
    setActiveScenarioId(null);
  };

  const handleApplyCityBaseline = () => {
    const cityPreset = getCityDemonstrationProfile(profile.city);
    setEnvironment({
      aqi: cityPreset.defaultAqi,
      recentRainfallMm: cityPreset.defaultRainfallMm,
      weatherCondition: cityPreset.defaultWeather,
      updatedAt: `Demonstration baseline · ${cityPreset.city}`,
      dataSourceLabel: `DEMONSTRATION DATA · ${cityPreset.city} representative profile`,
      isDemonstrationData: true,
    });
    setActiveScenarioId(null);
  };

  const handleUpdateProfileDate = (newDate: string) => {
    setProfile((prev) => ({
      ...prev,
      lastCleaningDate: newDate,
    }));
    setActiveScenarioId(null);
  };

  const handleAddCleaningEvent = (newEvent: Omit<CleaningEvent, 'id'>) => {
    const created: CleaningEvent = {
      ...newEvent,
      id: `evt-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    };
    const nextHistory = [created, ...history];
    setHistory(nextHistory);

    const latestDate = nextHistory.reduce(
      (latest, item) => (item.date > latest ? item.date : latest),
      newEvent.date
    );

    if (!profile.lastCleaningDate || latestDate >= profile.lastCleaningDate) {
      setProfile((prev) => ({
        ...prev,
        lastCleaningDate: latestDate,
      }));
    }
    setActiveScenarioId(null);
  };

  const handleDeleteCleaningEvent = (id: string) => {
    const nextHistory = history.filter((item) => item.id !== id);
    setHistory(nextHistory);

    if (nextHistory.length > 0) {
      const latestDate = nextHistory.reduce(
        (latest, item) => (item.date > latest ? item.date : latest),
        nextHistory[0].date
      );
      setProfile((prev) => ({
        ...prev,
        lastCleaningDate: latestDate,
      }));
    }
    setActiveScenarioId(null);
  };

  const handleSelectScenario = (scenario: SampleScenario) => {
    setProfile(scenario.profile);
    setEnvironment(scenario.environment);
    setHistory(scenario.history);
    setActiveScenarioId(scenario.id);
  };

  const handleResetDefault = () => {
    setProfile(INITIAL_INSTALLATION_PROFILE);
    setEnvironment(INITIAL_ENVIRONMENTAL_CONDITIONS);
    setHistory(INITIAL_CLEANING_HISTORY);
    setActiveScenarioId(null);
  };

  return (
    <div className="flex min-h-screen bg-[#F6F8F7] text-neutral-900">
      <SidebarNav
        activeSection={activeSection}
        onNavigate={handleNavigate}
        profile={profile}
        daysSinceCleaning={assessment.daysSinceLastCleaning}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <TopHeader
          activeSection={activeSection}
          installationName={profile.installationName}
          city={profile.city}
          activeScenarioTitle={activeScenarioTitle}
          onQuickLogCleaning={() => handleNavigate('history')}
        />

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 pb-24 sm:px-6 lg:px-8 lg:py-8 lg:pb-10">
          {activeSection === 'overview' && (
            <OverviewPage
              profile={profile}
              environment={environment}
              assessment={assessment}
              activeScenarioId={activeScenarioId}
              onNavigate={handleNavigate}
              onSelectScenario={handleSelectScenario}
              onResetDefault={handleResetDefault}
            />
          )}

          {activeSection === 'profile' && (
            <InstallationProfilePage
              profile={profile}
              onSaveProfile={handleSaveProfile}
            />
          )}

          {activeSection === 'environment' && (
            <EnvironmentalConditionsPage
              city={profile.city}
              environment={environment}
              onUpdateEnvironment={handleUpdateEnvironment}
              onApplyCityBaseline={handleApplyCityBaseline}
            />
          )}

          {activeSection === 'assessment' && (
            <CleaningAssessmentPage
              profile={profile}
              environment={environment}
              assessment={assessment}
              activeScenarioId={activeScenarioId}
              onUpdateProfileDate={handleUpdateProfileDate}
              onUpdateEnvironment={handleUpdateEnvironment}
              onSelectScenario={handleSelectScenario}
              onResetDefault={handleResetDefault}
            />
          )}

          {activeSection === 'history' && (
            <CleaningHistoryPage
              history={history}
              lastCleaningDate={profile.lastCleaningDate}
              onAddCleaningEvent={handleAddCleaningEvent}
              onDeleteCleaningEvent={handleDeleteCleaningEvent}
            />
          )}
        </main>
      </div>
    </div>
  );
}
