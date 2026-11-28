import Link from 'next/link';
import { Clock, Mail, ShieldCheck, Trash2 } from 'lucide-react';
import { COMPANY } from '@/lib/company';
import { buildMetadata } from '@/lib/metadata';

export const metadata = buildMetadata({
  title: 'Account Deletion Request',
  description: `How to request deletion of your ${COMPANY.brand} account and associated personal data without needing to log in.`,
  path: '/delete-account',
});

export default function DeleteAccountPage() {
  const mailtoSubject = encodeURIComponent('Delete my Arthrocore account');
  const mailtoBody = encodeURIComponent(
    `Hello ${COMPANY.brand} Team,\n\nPlease delete my ${COMPANY.brand} account and associated personal data.\n\nRegistered mobile number: \nFull name: \n\nThank you.`
  );
  const mailtoHref = `mailto:${COMPANY.email}?subject=${mailtoSubject}&body=${mailtoBody}`;

  return (
    <div className="bg-background py-12 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-primarySoft bg-white p-7 shadow-sm sm:p-10">
          <header className="border-b border-primarySoft pb-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primarySoft px-3.5 py-1 text-xs font-semibold text-primary">
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              Account &amp; Data Deletion
            </span>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Account Deletion Request
            </h1>
            <p className="mt-2 text-sm text-muted">
              {COMPANY.brand} &middot; Operated by {COMPANY.legalName} &middot;
              No login required
            </p>
          </header>

          <div className="mt-8 space-y-8 text-[15px] leading-relaxed text-ink/90">
            <section>
              <h2 className="text-xl font-bold text-ink">
                How to request account deletion
              </h2>
              <p className="mt-3">
                You can request deletion of your {COMPANY.brand} account and
                associated personal data at any time without logging into the
                app:
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li>
                  Email{' '}
                  <a
                    href={`mailto:${COMPANY.email}`}
                    className="font-medium text-primary underline"
                  >
                    {COMPANY.email}
                  </a>{' '}
                  from your registered contact, or use the subject line{' '}
                  <strong>&ldquo;Delete my Arthrocore account&rdquo;</strong>{' '}
                  and include your registered mobile number.
                </li>
                <li>
                  For verification, our team may confirm the request against
                  your registered mobile number before processing.
                </li>
              </ul>

              <div className="mt-6">
                <a
                  href={mailtoHref}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-primaryLight"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Request deletion by email
                </a>
              </div>
            </section>

            <section className="flex items-start gap-3.5 rounded-2xl bg-primarySoft/50 p-5">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              <div>
                <h2 className="text-base font-bold text-ink">
                  Completed within 30 days
                </h2>
                <p className="mt-1 text-sm text-muted">
                  We will complete your account deletion request within 30 days
                  of verifying your identity, except for records we must retain
                  by law.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold text-ink">What is deleted</h2>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li>
                  Your {COMPANY.brand} profile details (name, mobile number,
                  date of birth, gender, and preferred language).
                </li>
                <li>
                  Health notes or concerns you submitted and your referring
                  doctor link.
                </li>
                <li>
                  Consented online session video recordings associated with your
                  account, where not required to be retained by law.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold text-ink">
                What must be kept by law
              </h2>
              <p className="mt-3">
                Certain records cannot be immediately erased where retention is
                required under applicable Indian law, including:
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-5">
                <li>
                  Payment, billing, and tax/accounting records (such as Razorpay
                  payment IDs, transaction amounts, and dates) required for
                  statutory financial and audit compliance.
                </li>
                <li>
                  Care records or logs where retention is mandated by applicable
                  healthcare or legal regulations, or for resolving active
                  disputes or fraud prevention.
                </li>
              </ul>
              <p className="mt-3 text-sm text-muted">
                Any retained records are securely isolated and deleted or
                anonymised once the statutory retention period expires.
              </p>
            </section>

            <section className="border-t border-primarySoft pt-6 text-sm text-muted">
              <div className="flex items-center gap-2 text-ink">
                <ShieldCheck className="h-4 w-4 text-teal" aria-hidden="true" />
                <span className="font-semibold">Need help?</span>
              </div>
              <p className="mt-2">
                Contact our Grievance Officer ({COMPANY.grievanceOfficer.name})
                at{' '}
                <a
                  href={`mailto:${COMPANY.grievanceOfficer.email}`}
                  className="font-medium text-primary underline"
                >
                  {COMPANY.grievanceOfficer.email}
                </a>{' '}
                or{' '}
                <a
                  href={`tel:${COMPANY.grievanceOfficer.phone}`}
                  className="font-medium text-primary underline"
                >
                  {COMPANY.grievanceOfficer.phone}
                </a>
                . See our{' '}
                <Link href="/privacy" className="font-medium text-primary underline">
                  Privacy Policy
                </Link>{' '}
                for full details.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
