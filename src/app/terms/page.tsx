import Link from 'next/link';
import { COMPANY } from '@/lib/company';
import { buildMetadata } from '@/lib/metadata';
import { LegalLayout, type TocItem } from '@/components/LegalLayout';

export const metadata = buildMetadata({
  title: 'Terms and Conditions',
  description: `Terms and Conditions governing your use of the ${COMPANY.brand} mobile application and website.`,
  path: '/terms',
});

const TOC: TocItem[] = [
  { id: 'about-arthrocore', label: '1. About Arthrocore' },
  { id: 'eligibility-and-accounts', label: '2. Eligibility and Accounts' },
  { id: 'booking-sessions', label: '3. Booking Sessions' },
  { id: 'fees-and-payments', label: '4. Fees and Payments' },
  { id: 'cancellations-and-refunds', label: '5. Cancellations and Refunds' },
  { id: 'session-recordings', label: '6. Session Recordings' },
  { id: 'medical-disclaimer', label: '7. Medical Disclaimer' },
  { id: 'your-responsibilities', label: '8. Your Responsibilities' },
  { id: 'intellectual-property', label: '9. Intellectual Property' },
  { id: 'limitation-of-liability', label: '10. Limitation of Liability' },
  { id: 'suspension-and-termination', label: '11. Suspension and Termination' },
  { id: 'governing-law-and-disputes', label: '12. Governing Law and Disputes' },
  { id: 'changes-to-these-terms', label: '13. Changes to These Terms' },
  { id: 'contact', label: '14. Contact' },
];

export default function TermsPage() {
  return (
    <LegalLayout title="Terms and Conditions" toc={TOC}>
      <p>
        These Terms and Conditions (&ldquo;Terms&rdquo;) govern your use of the{' '}
        {COMPANY.brand} mobile application and website (together, the
        &ldquo;Platform&rdquo;), operated by {COMPANY.legalName}, CIN{' '}
        {COMPANY.cin}, having its registered office at {COMPANY.address} (&ldquo;
        {COMPANY.brand}&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;,
        &ldquo;our&rdquo;). By creating an account or using the Platform you
        agree to these Terms. If you do not agree, please do not use the
        Platform.
      </p>

      <section id="about-arthrocore" className="scroll-mt-24">
        <h2 className="text-xl font-bold text-ink">1. About {COMPANY.brand}</h2>
        <p className="mt-3">
          {COMPANY.brand} is a physiotherapy platform that lets patients book
          physiotherapy sessions (online by video call, or in person at our
          centre), lets referring doctors follow the progress of patients who
          choose them, and lets physiotherapists manage their schedule and
          conduct sessions. {COMPANY.brand} is not an emergency service.
        </p>
      </section>

      <section id="eligibility-and-accounts" className="scroll-mt-24">
        <h2 className="text-xl font-bold text-ink">2. Eligibility and Accounts</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            You must be 18 years or older to create an account. A parent or
            legal guardian may create an account and book sessions on behalf of
            a minor.
          </li>
          <li>
            You sign in using your mobile number and a one-time password (OTP).
            You are responsible for all activity under your account and for
            keeping your device secure.
          </li>
          <li>
            You must provide accurate information, including your name, date of
            birth, gender and any health note you choose to share.
          </li>
          <li>
            Doctor and physiotherapist accounts require a valid access code
            issued by {COMPANY.brand} and are intended only for verified
            professionals.
          </li>
        </ul>
      </section>

      <section id="booking-sessions" className="scroll-mt-24">
        <h2 className="text-xl font-bold text-ink">3. Booking Sessions</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            Sessions are booked through the Platform by selecting a session
            type, date, time slot and duration.
          </li>
          <li>
            A booking is confirmed once payment is completed online, or once you
            choose the pay-at-centre option where available.
          </li>
          <li>
            Online sessions are delivered by video call inside the app. You need
            a working camera, microphone and a stable internet connection.
          </li>
          <li>
            In-centre sessions take place at our centre address shown on the
            Platform and on our{' '}
            <Link href="/contact" className="font-medium text-primary underline">
              Contact page
            </Link>
            .
          </li>
        </ul>
      </section>

      <section id="fees-and-payments" className="scroll-mt-24">
        <h2 className="text-xl font-bold text-ink">4. Fees and Payments</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            All prices are shown in Indian Rupees (INR) on the Platform and on
            our{' '}
            <Link href="/pricing" className="font-medium text-primary underline">
              Pricing page
            </Link>
            . The price shown at checkout is the price you pay.
          </li>
          <li>
            Online payments are processed by Razorpay, a third-party payment
            gateway. We do not store your card, UPI or bank details.
          </li>
          <li>
            Promotional offers, discounts and coupon codes are subject to their
            stated conditions and may be withdrawn at any time for new bookings.
          </li>
          <li>
            For pay-at-centre bookings, payment is due at the centre at the time
            of the session.
          </li>
        </ul>
      </section>

      <section id="cancellations-and-refunds" className="scroll-mt-24">
        <h2 className="text-xl font-bold text-ink">5. Cancellations and Refunds</h2>
        <p className="mt-3">
          Cancellations, rescheduling and refunds are governed by our{' '}
          <Link href="/refund-policy" className="font-medium text-primary underline">
            Cancellation and Refund Policy
          </Link>
          , which forms part of these Terms.
        </p>
      </section>

      <section id="session-recordings" className="scroll-mt-24">
        <h2 className="text-xl font-bold text-ink">6. Session Recordings</h2>
        <p className="mt-3">
          Online sessions may be recorded only for patient care and
          record-keeping. Recordings are made with the patient&apos;s knowledge
          and consent, are accessible to the patient&apos;s selected referring
          doctor and the treating physiotherapist, and are handled as described
          in our{' '}
          <Link href="/privacy" className="font-medium text-primary underline">
            Privacy Policy
          </Link>
          . You must not record, copy or share a session without the written
          permission of all participants.
        </p>
      </section>

      <section id="medical-disclaimer" className="scroll-mt-24">
        <h2 className="text-xl font-bold text-ink">7. Medical Disclaimer</h2>
        <p className="mt-3">
          Physiotherapy sessions and any information on the Platform are
          provided to support your care and are not a substitute for a medical
          diagnosis or emergency treatment. Do not use the Platform in an
          emergency; contact your nearest hospital or emergency services. Follow
          the advice of your doctor and physiotherapist and inform them of any
          pain, discomfort or change in your condition during or after
          exercises.
        </p>
      </section>

      <section id="your-responsibilities" className="scroll-mt-24">
        <h2 className="text-xl font-bold text-ink">8. Your Responsibilities</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            Provide accurate and complete health information relevant to your
            session.
          </li>
          <li>
            Attend sessions on time and be present in a safe, quiet space for
            online sessions.
          </li>
          <li>
            Do not misuse the Platform, attempt unauthorised access, interfere
            with its operation, or use it for unlawful purposes.
          </li>
          <li>
            Treat physiotherapists, doctors and our staff with respect. We may
            suspend accounts that involve abuse or harassment.
          </li>
        </ul>
      </section>

      <section id="intellectual-property" className="scroll-mt-24">
        <h2 className="text-xl font-bold text-ink">9. Intellectual Property</h2>
        <p className="mt-3">
          The {COMPANY.brand} name, logo, app design, content and software are
          owned by us or our licensors. You may not copy, modify, distribute or
          reverse engineer any part of the Platform without our written
          permission.
        </p>
      </section>

      <section id="limitation-of-liability" className="scroll-mt-24">
        <h2 className="text-xl font-bold text-ink">10. Limitation of Liability</h2>
        <p className="mt-3">
          To the maximum extent permitted by law, {COMPANY.brand} is not liable
          for indirect or consequential losses arising from your use of the
          Platform, for interruptions caused by internet or device problems, or
          for decisions you make without consulting your doctor. Nothing in
          these Terms excludes liability that cannot be excluded under
          applicable law. Our total liability for any claim relating to a
          booking is limited to the amount you paid for that booking.
        </p>
      </section>

      <section id="suspension-and-termination" className="scroll-mt-24">
        <h2 className="text-xl font-bold text-ink">11. Suspension and Termination</h2>
        <p className="mt-3">
          You may stop using the Platform and request deletion of your account
          at any time (see{' '}
          <Link href="/privacy" className="font-medium text-primary underline">
            Privacy Policy
          </Link>
          ). We may suspend or terminate access if you breach these Terms or
          misuse the Platform.
        </p>
      </section>

      <section id="governing-law-and-disputes" className="scroll-mt-24">
        <h2 className="text-xl font-bold text-ink">12. Governing Law and Disputes</h2>
        <p className="mt-3">
          These Terms are governed by the laws of India. Subject to our
          grievance process on our{' '}
          <Link href="/contact" className="font-medium text-primary underline">
            Contact Us
          </Link>{' '}
          page, the courts at {COMPANY.city} have exclusive jurisdiction over
          any dispute arising from these Terms.
        </p>
      </section>

      <section id="changes-to-these-terms" className="scroll-mt-24">
        <h2 className="text-xl font-bold text-ink">13. Changes to These Terms</h2>
        <p className="mt-3">
          We may update these Terms from time to time. The latest version will
          always be available on our website, with the date it was last updated.
          Continued use of the Platform after changes means you accept the
          updated Terms.
        </p>
      </section>

      <section id="contact" className="scroll-mt-24">
        <h2 className="text-xl font-bold text-ink">14. Contact</h2>
        <p className="mt-3">
          Questions about these Terms:{' '}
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
          .
        </p>
      </section>
    </LegalLayout>
  );
}
