import { BOOKING_URL } from '@/lib/booking';

// Quiet text link to the booking page, used under the lead forms.
export function BookCallLink({ label = 'Book a strategy call' }: { label?: string }) {
  return (
    <a href={BOOKING_URL} className="font-semibold text-brand-text underline-offset-4 hover:underline">
      {label} &rarr;
    </a>
  );
}
