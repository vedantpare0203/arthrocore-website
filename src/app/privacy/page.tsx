import Link from 'next/link';
import { COMPANY } from '@/lib/company';
import { buildMetadata } from '@/lib/metadata';
import { LegalLayout, type TocItem } from '@/components/LegalLayout';

export const metadata = buildMetadata({
  title: 'Privacy Policy',
  description: `Privacy Policy for ${COMPANY.brand}, operated by ${COMPANY.legalName}, in line with India's Digital Personal Data Protection Act, 2023.`,
  path: '/privacy',
});

const TOC: TocItem[] = [
  { id: 'data-we-collect', label: '1. Data We Collect' },
  { id: 'why-we-use-your-data', label: '2. Why We Use Your Data' },
  { id: 'consent', label: '3. Consent' },
  { id: 'who-we-share-data-with', label: '4. Who We Share Data With' },
  { id: 'storage-and-security', label: '5. Storage and Security' },
  { id: 'how-long-we-keep-data', label: '6. How Long We Keep Data' },
  { id: 'your-rights', label: '7. Your Rights' },
  { id: 'childrens-data', label: "8. Children's Data" },
  { id: 'account-deletion', label: '9. Account Deletion' },
  { id: 'website-cookies', label: '10. Website Cookies' },
  { id: 'changes-to-this-policy', label: '11. Changes to This Policy' },
  { id: 'contact', label: '12. Contact' },
];

export default function PrivacyPage() {
  return (
    <LegalLayout title="Privacy Policy" toc={TOC}>
      <p>
        This Privacy Policy explains how {COMPANY.legalName} (&ldquo;
        {COMPANY.brand}&rdquo;) collects, uses, shares and protects your personal
        data when you use our app and website. We handle personal data in line
        with the Digital Personal Data Protection Act, 2023 and other applicable
        Indian law. For this policy, {COMPANY.brand} is the data fiduciary.
      </p>

      <section id="data-we-collect" className="scroll-mt-24">
        <h2 className="text-xl font-bold text-ink">1. Data We Collect</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            <strong>Account details:</strong> name, mobile number, date of
            birth, gender and preferred language.
          </li>
          <li>
            <strong>Health information you choose to provide:</strong> a health
            note or concern, and the referring doctor you select.
          </li>
          <li>
            <strong>Booking details:</strong> session type, date, time,
            duration and status.
          </li>
          <li>
            <strong>Payment details:</strong> payment status, amount and
            Razorpay payment ID. Card, UPI and bank details are handled by
            Razorpay and are not stored by us.
          </li>
          <li>
            <strong>Session recordings:</strong> video recordings of online
            sessions, where made with your consent.
          </li>
          <li>
            <strong>Device and usage data:</strong> app version, device type and
            basic diagnostics needed to keep the app working.
          </li>
          <li>
            <strong>For doctors and physiotherapists:</strong> name,
            specialisation, clinic or hospital name, registration number and
            email.
          </li>
        </ul>
      </section>

      <section id="why-we-use-your-data" className="scroll-mt-24">
        <h2 className="text-xl font-bold text-ink">2. Why We Use Your Data</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>To create your account, verify you by OTP and keep your profile.</li>
          <li>To book, manage and deliver your sessions, including video calls.</li>
          <li>To process payments and issue refunds.</li>
          <li>
            To let your selected doctor and treating physiotherapist follow your
            care and progress.
          </li>
          <li>
            To send booking confirmations and reminders, and to respond to your
            requests.
          </li>
          <li>
            To improve the Platform, prevent fraud and meet legal obligations.
          </li>
        </ul>
      </section>

      <section id="consent" className="scroll-mt-24">
        <h2 className="text-xl font-bold text-ink">3. Consent</h2>
        <p className="mt-3">
          We process your personal data based on your consent, given when you
          register and use the Platform, and for certain legitimate uses
          permitted by law. You can withdraw consent at any time by contacting
          us; withdrawal may mean we can no longer provide some services.
        </p>
      </section>

      <section id="who-we-share-data-with" className="scroll-mt-24">
        <h2 className="text-xl font-bold text-ink">4. Who We Share Data With</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>
            Your selected referring doctor and the physiotherapist assigned to
            your session, to the extent needed for your care.
          </li>
          <li>Razorpay, for payment processing.</li>
          <li>
            Google Firebase (Authentication and Cloud Firestore) for sign-in and
            data storage.
          </li>
          <li>Our video-call provider, to connect online sessions.</li>
          <li>Our media storage provider, for session recordings.</li>
          <li>Authorities, where required by law.</li>
        </ul>
        <p className="mt-3 font-medium text-ink">We do not sell your personal data.</p>
      </section>

      <section id="storage-and-security" className="scroll-mt-24">
        <h2 className="text-xl font-bold text-ink">5. Storage and Security</h2>
        <p className="mt-3">
          Your data is stored with reputable cloud providers using access
          controls and encrypted connections. Access by doctors and
          physiotherapists is limited to patients linked to them. No system is
          completely secure, but we take reasonable steps to protect your data.
        </p>
      </section>

      <section id="how-long-we-keep-data" className="scroll-mt-24">
        <h2 className="text-xl font-bold text-ink">6. How Long We Keep Data</h2>
        <p className="mt-3">
          We keep your data while your account is active and for as long as
          needed for your care records, legal and accounting requirements. After
          that it is deleted or anonymised.
        </p>
      </section>

      <section id="your-rights" className="scroll-mt-24">
        <h2 className="text-xl font-bold text-ink">7. Your Rights</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5">
          <li>Access a summary of the personal data we hold about you.</li>
          <li>Ask us to correct inaccurate or incomplete data.</li>
          <li>
            Ask us to erase your data, subject to legal retention requirements.
          </li>
          <li>Withdraw your consent.</li>
          <li>
            Raise a grievance with our Grievance Officer (see our{' '}
            <Link href="/contact" className="font-medium text-primary underline">
              Contact Us
            </Link>{' '}
            page).
          </li>
        </ul>
        <p className="mt-3">
          To exercise these rights, email{' '}
          <a
            href={`mailto:${COMPANY.email}`}
            className="font-medium text-primary underline"
          >
            {COMPANY.email}
          </a>{' '}
          from your registered contact or call{' '}
          <a
            href={`tel:${COMPANY.phone}`}
            className="font-medium text-primary underline"
          >
            {COMPANY.phone}
          </a>
          .
        </p>
      </section>

      <section id="childrens-data" className="scroll-mt-24">
        <h2 className="text-xl font-bold text-ink">8. Children&apos;s Data</h2>
        <p className="mt-3">
          The Platform is intended for adults. Where a minor receives care, a
          parent or legal guardian must create the account and give consent for
          the child. We do not knowingly collect a child&apos;s data without
          verifiable parental consent.
        </p>
      </section>

      <section id="account-deletion" className="scroll-mt-24">
        <h2 className="text-xl font-bold text-ink">9. Account Deletion</h2>
        <p className="mt-3">
          To delete your account and associated data, email{' '}
          <a
            href={`mailto:${COMPANY.email}`}
            className="font-medium text-primary underline"
          >
            {COMPANY.email}
          </a>{' '}
          with your registered mobile number, or visit our{' '}
          <Link
            href="/delete-account"
            className="font-medium text-primary underline"
          >
            Account Deletion Request page
          </Link>
          . We will complete the request within 30 days, except for records we
          must keep by law.
        </p>
      </section>

      <section id="website-cookies" className="scroll-mt-24">
        <h2 className="text-xl font-bold text-ink">10. Website Cookies</h2>
        <p className="mt-3">
          Our website may use basic cookies or analytics to understand traffic.
          You can control cookies through your browser settings.
        </p>
      </section>

      <section id="changes-to-this-policy" className="scroll-mt-24">
        <h2 className="text-xl font-bold text-ink">11. Changes to This Policy</h2>
        <p className="mt-3">
          We may update this policy. The updated version will be posted on our
          website with the revised date.
        </p>
      </section>

      <section id="contact" className="scroll-mt-24">
        <h2 className="text-xl font-bold text-ink">12. Contact</h2>
        <p className="mt-3">
          Grievance Officer: {COMPANY.grievanceOfficer.name}, Email:{' '}
          <a
            href={`mailto:${COMPANY.grievanceOfficer.email}`}
            className="font-medium text-primary underline"
          >
            {COMPANY.grievanceOfficer.email}
          </a>
          , Phone:{' '}
          <a
            href={`tel:${COMPANY.grievanceOfficer.phone}`}
            className="font-medium text-primary underline"
          >
            {COMPANY.grievanceOfficer.phone}
          </a>
          .
        </p>
      </section>
    </LegalLayout>
  );
}
