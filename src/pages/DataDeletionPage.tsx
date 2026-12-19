import { Link } from 'react-router-dom'
import { LegalLayout } from '../components/LegalLayout'

export function DataDeletionPage() {
  return (
    <LegalLayout title="Delete your data · Black'N'Round">
      <div className="legal-intro">
        <h1>Delete your data</h1>
        <p className="legal-updated">Last updated: 14 December 2026</p>
        <p className="legal-lead">
          How to disconnect your social accounts from Black'N'Round, delete your account, or ask us to delete data about
          you.
        </p>
      </div>
      <section className="legal-section">
        <h2>Disconnect Facebook, Instagram or Google</h2>
        <ul>
          <li>
            In Black'N'Round, go to <b>Settings › Social media</b> and select <b>Disconnect</b> next to the account.
          </li>
          <li>We stop using that account straight away and delete its access permissions.</li>
          <li>
            Posts, comments, messages, reviews and results we stored from it are deleted within 30 days. Posts already
            published stay on your Page; delete those on Facebook, Instagram or Google if you want them gone.
          </li>
        </ul>
        <p>
          You can also remove Black'N'Round from the platform's side: on Facebook,{' '}
          <b>Settings & privacy › Settings › Business integrations</b>, then remove Black'N'Round; on Google,{' '}
          <a href="https://myaccount.google.com/permissions">myaccount.google.com/permissions</a>. When Meta or Google
          tells us you removed access, we delete that account's data the same way.
        </p>
      </section>
      <section className="legal-section">
        <h2>Delete your whole Black'N'Round account</h2>
        <p>
          Email{' '}
          <a href="mailto:contact@bayescompass.com?subject=Delete%20my%20Black%27N%27Round%20data">
            contact@bayescompass.com
          </a>{' '}
          from the email address on your account, with the subject "Delete my Black'N'Round data" and your business name
          and phone number.
        </p>
        <ul>
          <li>We confirm your request within 7 days and give you a reference number.</li>
          <li>Before deletion you can ask us for an export of your sales, purchases and customer list.</li>
          <li>
            We delete your account and its data within 90 days. Invoices and tax records the law requires us to keep are
            kept only for that period, then deleted.
          </li>
        </ul>
      </section>
      <section className="legal-section">
        <h2>If you're a dealer's customer, or commented on a dealer's post</h2>
        <p>
          Email <a href="mailto:contact@bayescompass.com?subject=Delete%20my%20data">contact@bayescompass.com</a> with
          your name, phone number or social media name, and the store you dealt with. We remove your details from that
          dealer's Black'N'Round account within 30 days and let the dealer know, except records such as invoices that the
          law requires the dealer to keep.
        </p>
      </section>
      <section className="legal-section">
        <h2>Check on a request</h2>
        <p>
          Reply to our confirmation email with your reference number, or write to{' '}
          <a href="mailto:contact@bayescompass.com">contact@bayescompass.com</a>. Our{' '}
          <Link to="/privacy-policy">privacy policy</Link> explains what we collect and your other rights.
        </p>
      </section>
    </LegalLayout>
  )
}
