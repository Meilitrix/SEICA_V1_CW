import { Info } from 'lucide-react';

interface DisclaimerBannerProps {
  title?: string;
  message: string;
}

export function DisclaimerBanner({
  title = 'Demonstration Data & Decision-Support Notice',
  message,
}: DisclaimerBannerProps) {
  return (
    <div className="flex items-start gap-3 rounded-lg border border-neutral-200 bg-neutral-50 px-4 py-3 text-xs leading-relaxed text-neutral-700">
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#144332]" aria-hidden="true" />
      <div>
        <span className="font-semibold text-neutral-900">{title}: </span>
        <span>{message}</span>
      </div>
    </div>
  );
}
