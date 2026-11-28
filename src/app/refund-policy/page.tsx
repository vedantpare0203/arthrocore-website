import { COMPANY } from '@/lib/company';
import { buildMetadata } from '@/lib/metadata';
import { LegalLayout, type TocItem } from '@/components/LegalLayout';

export const metadata = buildMetadata({
  title: 'Cancellation and Refund Policy',
  description: `Cancellation, rescheduling, and refund rules for ${COMPANY.brand} physiotherapy sessions.`,
  path: '/refund-policy',
});

const TOC: TocItem[] = [
  { id: 'cancellation-by-you', label: '1. Cancellation by You' },
  { id: 'cancellation-or-change-by-arthrocore', label: '2. Cancellation or Change by Arthrocore' },
  { id: 'technical-failure', label: '3. Technical Failure' },
  { id: 'pay-at-centre-bookings', label: '4. Pay-at-Centre Bookings' },
  { id: 'how-refunds-are-paid', label: '5. How Refunds Are Paid' },
  { id: 'how-to-request-a-refund', label: '6. How to Request a Refund or Cancellation' },
];

export default function RefundPolicyPage() {
  return (
    <LegalLayout title="Cancellation and Refund Policy" toc={TOC}>
      <p>
        We want booking with {COMPANY.brand} to be fair and clear. This policy
        explains how cancellations and refunds work.
      </p>

      <section id="cancellation-by-you" className="scroll-mt-24">
        <h2 className="text-xl font-bold text-ink">1. Cancellation by You</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full border-collapse rounded-2xl border border-primarySoft text-left text-sm">
            <thead>
              <tr className="border-b border-primarySoft bg-primarySoft/60 text-ink">
                <th className="px-4 py-3 font-semibold">When you cancel</th>
                <th className="px-4 py-3 font-semibold">Refund</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-primarySoft">
              <tr>
                <td className="px-4 py-3">4 hours or more before the session start time</td>
                <td className="px-4 py-3 font-semibold text-ink">100% refund</td>
              </tr>
              <tr>
                <td className="px-4 py-3">Less than 4 hours before the session start time</td>
                <td className="px-4 py-3 font-semibold text-ink">50% refund</td>
              </tr>
              <tr>
                <td className="px-4 py-3">No-show or cancellation after the session has started</td>
                <td className="px-4 py-3 font-semibold text-ink">No refund</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section id="cancellation-or-change-by-arthrocore" className="scroll-mt-24">
        <h2 className="text-xl font-bold text-ink">
          2. Cancellation or Change by {COMPANY.brand}
        </h2>
        <p className="mt-3">
          If we or the physiotherapist cancel, or are unable to attend, you will
          get a full refund, or a free reschedule if you prefer.
        </p>
      </section>

      <section id="technical-failure" className="scroll-mt-24">
        <h2 className="text-xl font-bold text-ink">3. Technical Failure</h2>
        <p className="mt-3">
          If a session cannot take place because of a technical failure on our
          side, you will get a full refund or a free re-booking. If the problem
          is on your side (for example, no internet or a faulty device), the
          cancellation rules above apply.
        </p>
      </section>

      <section id="pay-at-centre-bookings" className="scroll-mt-24">
        <h2 className="text-xl font-bold text-ink">4. Pay-at-Centre Bookings</h2>
        <p className="mt-3">
          Bookings with the pay-at-centre option involve no advance payment, so
          no refund applies. Please cancel in the app if you cannot attend.
        </p>
      </section>

      <section id="how-refunds-are-paid" className="scroll-mt-24">
        <h2 className="text-xl font-bold text-ink">5. How Refunds Are Paid</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>Approved refunds are returned to the original payment method.</li>
          <li>
            Refunds are processed within 5 to 7 business days after approval.
            Your bank may take additional time to show the credit.
          </li>
        </ul>
      </section>

      <section id="how-to-request-a-refund" className="scroll-mt-24">
        <h2 className="text-xl font-bold text-ink">
          6. How to Request a Refund or Cancellation
        </h2>
        <p className="mt-3">
          Cancel the booking in the app where available, or email{' '}
          <a
            href={`mailto:${COMPANY.email}`}
            className="font-medium text-primary underline"
          >
            {COMPANY.email}
          </a>{' '}
          with your registered mobile number and booking date. We respond within
          48 hours.
        </p>
      </section>
    </LegalLayout>
  );
}
