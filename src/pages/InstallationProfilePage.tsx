import { CheckCircle2, MapPin } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { getCityDemonstrationProfile, PAKISTAN_CITIES } from '../data/pakistanCities';
import { InstallationProfile, InstallationType, PakistanCity } from '../types/solar';

interface InstallationProfilePageProps {
  profile: InstallationProfile;
  onSaveProfile: (updated: InstallationProfile, syncCityEnvironment: boolean) => void;
}

export function InstallationProfilePage({
  profile,
  onSaveProfile,
}: InstallationProfilePageProps) {
  const [installationName, setInstallationName] = useState(profile.installationName);
  const [city, setCity] = useState<PakistanCity>(profile.city);
  const [installationType, setInstallationType] = useState<InstallationType>(
    profile.installationType
  );
  const [systemCapacityKw, setSystemCapacityKw] = useState(String(profile.systemCapacityKw));
  const [panelCount, setPanelCount] = useState(
    profile.panelCount !== undefined ? String(profile.panelCount) : ''
  );
  const [lastCleaningDate, setLastCleaningDate] = useState(profile.lastCleaningDate);
  const [syncCityEnvironment, setSyncCityEnvironment] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [savedNotice, setSavedNotice] = useState(false);

  // Sync draft form if external state changes (e.g., loading a hypothetical scenario)
  useEffect(() => {
    setInstallationName(profile.installationName);
    setCity(profile.city);
    setInstallationType(profile.installationType);
    setSystemCapacityKw(String(profile.systemCapacityKw));
    setPanelCount(profile.panelCount !== undefined ? String(profile.panelCount) : '');
    setLastCleaningDate(profile.lastCleaningDate);
    setErrorMsg(null);
  }, [profile]);

  const selectedCityInfo = getCityDemonstrationProfile(city);
  const todayIso = new Date().toISOString().split('T')[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedNotice(false);

    const trimmedName = installationName.trim();
    if (!trimmedName) {
      setErrorMsg('Please enter an installation name.');
      return;
    }

    const parsedCapacity = Number(systemCapacityKw);
    if (!Number.isFinite(parsedCapacity) || parsedCapacity <= 0 || parsedCapacity > 10000) {
      setErrorMsg('Please enter a valid system capacity in kW (greater than 0).');
      return;
    }

    let parsedPanels: number | undefined = undefined;
    if (panelCount.trim() !== '') {
      const numPanels = Number(panelCount);
      if (!Number.isInteger(numPanels) || numPanels <= 0 || numPanels > 50000) {
        setErrorMsg('Number of panels must be a whole positive number, or left blank.');
        return;
      }
      parsedPanels = numPanels;
    }

    if (!lastCleaningDate || !/^\d{4}-\d{2}-\d{2}$/.test(lastCleaningDate)) {
      setErrorMsg('Please enter a valid last cleaning date.');
      return;
    }

    setErrorMsg(null);
    onSaveProfile(
      {
        installationName: trimmedName,
        city,
        installationType,
        systemCapacityKw: Math.round(parsedCapacity * 10) / 10,
        panelCount: parsedPanels,
        lastCleaningDate,
      },
      syncCityEnvironment && city !== profile.city
    );
    setSavedNotice(true);
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <section className="rounded-xl border border-neutral-200 bg-white p-6 lg:col-span-8">
        <div className="border-b border-neutral-100 pb-4">
          <h2 className="text-lg font-semibold text-neutral-900">
            Solar Installation Details
          </h2>
          <p className="mt-1 text-sm text-neutral-600">
            Configure your installation profile. Location is selected manually by city—no GPS or device location access is requested.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-5" noValidate>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label
                htmlFor="installation-name"
                className="block text-sm font-medium text-neutral-800"
              >
                Installation Name
              </label>
              <input
                id="installation-name"
                type="text"
                value={installationName}
                onChange={(e) => {
                  setInstallationName(e.target.value);
                  setSavedNotice(false);
                }}
                placeholder="e.g., Gulberg Rooftop Array"
                className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-[#144332] focus:outline-none focus:ring-1 focus:ring-[#144332]"
              />
            </div>

            <div>
              <label
                htmlFor="installation-city"
                className="block text-sm font-medium text-neutral-800"
              >
                City (Pakistan)
              </label>
              <select
                id="installation-city"
                value={city}
                onChange={(e) => {
                  setCity(e.target.value as PakistanCity);
                  setSavedNotice(false);
                }}
                className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-900 focus:border-[#144332] focus:outline-none focus:ring-1 focus:ring-[#144332]"
              >
                {PAKISTAN_CITIES.map((entry) => (
                  <option key={entry.city} value={entry.city}>
                    {entry.city} ({entry.provinceOrTerritory})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <span className="block text-sm font-medium text-neutral-800">
                Installation Type
              </span>
              <div
                className="mt-1.5 grid grid-cols-2 gap-1 rounded-lg border border-neutral-200 bg-neutral-100 p-1"
                role="radiogroup"
                aria-label="Installation Type"
              >
                {(['Residential', 'Commercial'] as InstallationType[]).map((type) => {
                  const selected = installationType === type;
                  return (
                    <button
                      key={type}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      onClick={() => {
                        setInstallationType(type);
                        setSavedNotice(false);
                      }}
                      className={`rounded-md px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                        selected
                          ? 'bg-white text-neutral-900 shadow-xs'
                          : 'text-neutral-600 hover:text-neutral-900'
                      }`}
                    >
                      {type}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label
                htmlFor="system-capacity"
                className="block text-sm font-medium text-neutral-800"
              >
                System Capacity (kW)
              </label>
              <input
                id="system-capacity"
                type="number"
                min="0.5"
                max="10000"
                step="0.5"
                value={systemCapacityKw}
                onChange={(e) => {
                  setSystemCapacityKw(e.target.value);
                  setSavedNotice(false);
                }}
                className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 font-mono text-sm text-neutral-900 tabular-nums focus:border-[#144332] focus:outline-none focus:ring-1 focus:ring-[#144332]"
              />
            </div>

            <div>
              <label
                htmlFor="panel-count"
                className="block text-sm font-medium text-neutral-800"
              >
                Number of Solar Panels <span className="font-normal text-neutral-500">(optional)</span>
              </label>
              <input
                id="panel-count"
                type="number"
                min="1"
                max="50000"
                step="1"
                value={panelCount}
                onChange={(e) => {
                  setPanelCount(e.target.value);
                  setSavedNotice(false);
                }}
                placeholder="e.g., 18"
                className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 font-mono text-sm text-neutral-900 tabular-nums placeholder:text-neutral-400 focus:border-[#144332] focus:outline-none focus:ring-1 focus:ring-[#144332]"
              />
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="last-cleaning-date"
                className="block text-sm font-medium text-neutral-800"
              >
                Last Cleaning Date
              </label>
              <input
                id="last-cleaning-date"
                type="date"
                max={todayIso}
                value={lastCleaningDate}
                onChange={(e) => {
                  setLastCleaningDate(e.target.value);
                  setSavedNotice(false);
                }}
                className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2.5 font-mono text-sm text-neutral-900 tabular-nums focus:border-[#144332] focus:outline-none focus:ring-1 focus:ring-[#144332] sm:max-w-xs"
              />
              <p className="mt-1 text-xs text-neutral-500">
                Changing this date updates your cleaning interval and assessment score immediately upon saving.
              </p>
            </div>
          </div>

          {city !== profile.city && (
            <div className="rounded-lg border border-neutral-200 bg-neutral-50 p-3.5">
              <label className="flex items-start gap-2.5 text-xs text-neutral-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={syncCityEnvironment}
                  onChange={(e) => setSyncCityEnvironment(e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-neutral-300 accent-[#144332]"
                />
                <span>
                  Also load <strong className="font-semibold text-neutral-900">{city}</strong> demonstration environmental values (AQI {selectedCityInfo.defaultAqi}, {selectedCityInfo.defaultRainfallMm} mm rainfall) when saving.
                </span>
              </label>
            </div>
          )}

          {errorMsg && (
            <div
              role="alert"
              className="rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-medium text-red-800"
            >
              {errorMsg}
            </div>
          )}

          {savedNotice && (
            <div
              role="status"
              className="flex items-center gap-2 rounded-lg border border-[#c5e2d2] bg-[#f2f9f5] px-4 py-2.5 text-xs font-medium text-[#144332]"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Installation profile updated and cleaning assessment recalculated.</span>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-end gap-3 border-t border-neutral-100 pt-4">
            <button
              type="button"
              onClick={() => {
                setInstallationName(profile.installationName);
                setCity(profile.city);
                setInstallationType(profile.installationType);
                setSystemCapacityKw(String(profile.systemCapacityKw));
                setPanelCount(profile.panelCount !== undefined ? String(profile.panelCount) : '');
                setLastCleaningDate(profile.lastCleaningDate);
                setErrorMsg(null);
                setSavedNotice(false);
              }}
              className="rounded-lg border border-neutral-200 bg-white px-4 py-2 text-xs font-medium text-neutral-700 hover:bg-neutral-50 transition-colors whitespace-nowrap"
            >
              Discard Edits
            </button>
            <button
              type="submit"
              className="rounded-lg bg-[#144332] px-5 py-2 text-xs font-medium text-white hover:bg-[#1a563f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#144332] transition-colors whitespace-nowrap"
            >
              Save Profile
            </button>
          </div>
        </form>
      </section>

      {/* City Regional Context Card */}
      <aside className="space-y-4 lg:col-span-4">
        <div className="rounded-xl border border-neutral-200 bg-white p-6">
          <div className="flex items-center gap-2 text-xs font-medium text-[#144332]">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Selected City Context</span>
          </div>
          <h3 className="mt-1.5 text-lg font-semibold text-neutral-900">
            {selectedCityInfo.city}
          </h3>
          <p className="text-xs text-neutral-500">{selectedCityInfo.provinceOrTerritory}</p>
          <p className="mt-3 text-sm leading-relaxed text-neutral-700">
            {selectedCityInfo.climateNote}
          </p>

          <div className="mt-4 border-t border-neutral-100 pt-4">
            <div className="text-xs font-medium text-neutral-500">
              Demonstration City Baseline
            </div>
            <div className="mt-2 grid grid-cols-2 gap-3">
              <div className="rounded-lg bg-neutral-50 p-3">
                <span className="text-[11px] text-neutral-500">Sample AQI</span>
                <p className="mt-0.5 font-mono text-base font-semibold text-neutral-900 tabular-nums">
                  {selectedCityInfo.defaultAqi}
                </p>
              </div>
              <div className="rounded-lg bg-neutral-50 p-3">
                <span className="text-[11px] text-neutral-500">Sample Rain</span>
                <p className="mt-0.5 font-mono text-base font-semibold text-neutral-900 tabular-nums">
                  {selectedCityInfo.defaultRainfallMm} mm
                </p>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
