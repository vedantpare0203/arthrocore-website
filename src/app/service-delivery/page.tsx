import { COMPANY } from '@/lib/company';
import { buildMetadata } from '@/lib/metadata';
import { LegalLayout, type TocItem } from '@/components/LegalLayout';

export const metadata = buildMetadata({
  title: 'Service Delivery Policy',
  description: `How online video sessions and in-centre physiotherapy sessions are delivered at ${COMPANY.brand}.`,
  path: '/service-delivery',
});

const TOC: TocItem[] = [
  { id: 'online-video-sessions', label: '1. Online Video Sessions' },
  { id: 'in-centre-sessions', label: '2. In-Centre Sessions' },
  { id: 'delays', label: '3. Delays' },
  { id: 'support', label: '4. Support' },
];

export default function ServiceDeliveryPage() {
  return (
    <LegalLayout title="Service Delivery Policy" toc={TOC}>
      <p>
        {COMPANY.brand} provides physiotherapy services. No physical goods are
        shipped.
      </p>

      <section id="online-video-sessions" className="scroll-mt-24">
        <h2 className="text-xl font-bold text-ink">1. Online Video Sessions</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            After your booking is confirmed, the session appears under Upcoming
            Sessions in the {COMPANY.brand} app.
          </li>
          <li>
            At the booked time, open the app and tap Join Session to connect
            with your physiotherapist by video.
          </li>
          <li>
            Service is delivered at the scheduled time. A confirmation is
            available immediately after booking.
          </li>
        </ul>
      </section>

      <section id="in-centre-sessions" className="scroll-mt-24">
        <h2 className="text-xl font-bold text-ink">2. In-Centre Sessions</h2>
        <p className="mt-3">
          In-centre sessions are delivered at our centre:{' '}
          {COMPANY.centreAddress}. Please arrive 10 minutes early. Your booking
          details are shown in the app.
        </p>
      </section>

      <section id="delays" className="scroll-mt-24">
        <h2 className="text-xl font-bold text-ink">3. Delays</h2>
        <p className="mt-3">
          If a physiotherapist is delayed, we will inform you through the app or
          by phone. If a session cannot be delivered, our{' '}
          <a href="/refund-policy" className="font-medium text-primary underline">
            Cancellation and Refund Policy
          </a>{' '}
          applies.
        </p>
      </section>

      <section id="support" className="scroll-mt-24">
        <h2 className="text-xl font-bold text-ink">4. Support</h2>
        <p className="mt-3">
          For help with joining a session or any other issue, contact{' '}
          <a
            href={`mailto:${COMPANY.email}`}
            className="font-medium text-primary underline"
          >
            {COMPANY.email}
          </a>{' '}
          or{' '}
          <a
            href={`tel:${COMPANY.phone}`}
            className="font-medium text-primary underline"
          >
            {COMPANY.phone}
          </a>
          , {COMPANY.hours}.
        </p>
      </section>
    </LegalLayout>
  );
}
