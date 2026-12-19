import { Link } from 'react-router-dom'
import { LegalLayout } from '../components/LegalLayout'

export function TermsOfServicePage() {
  return (
    <LegalLayout title="Terms of service · Black'N'Round">
      <div className="legal-intro">
        <h1>Terms of service</h1>
        <p className="legal-updated">Last updated: 14 December 2026</p>
        <p className="legal-lead">The rules for using Black'N'Round, written to be read in a few minutes.</p>
      </div>
      <section className="legal-section">
        <h2>Agreeing to these terms</h2>
        <p>
          These terms are an agreement between you, the business using Black'N'Round, and Bayes Compass Private Limited
          ("Bayes Compass", "we", "us"). By creating an account or using Black'N'Round, you agree to them on behalf of your
          business.
        </p>
      </section>
      <section className="legal-section">
        <h2>The service</h2>
        <p>
          Black'N'Round helps tire dealers run their business: sales, purchases, programs and rebates, price grids, stock,
          customers, accounting exports, planning and, if you choose, social media campaigns. We may improve, add or change
          features. If we remove a feature you rely on, we will tell you in advance.
        </p>
      </section>
      <section className="legal-section">
        <h2>Your account</h2>
        <ul>
          <li>The person who signs up is the account admin and can add or remove users.</li>
          <li>You keep log-in details safe and are responsible for what happens under your account.</li>
          <li>
            Tell us at <a href="mailto:contact@bayescompass.com">contact@bayescompass.com</a> straight away if you think
            your account has been misused.
          </li>
        </ul>
      </section>
      <section className="legal-section">
        <h2>Subscription and payment</h2>
        <p>
          Fees, billing period and what each plan includes are set out in your order or plan page: [PLAN AND BILLING
          TERMS]. Fees are billed in advance and exclude taxes, which are added where the law requires. If payment fails,
          we may pause the account after giving notice.
        </p>
      </section>
      <section className="legal-section">
        <h2>Your data</h2>
        <ul>
          <li>
            You own the data you put into Black'N'Round. You give us permission to store and process it only to provide the
            service to you, as described in our <Link to="/privacy-policy">privacy policy</Link>.
          </li>
          <li>You can export your data at any time.</li>
          <li>
            Black'N'Round uses automated tools, including AI, to read documents and make suggestions. Check important
            figures before you rely on them. You remain responsible for your prices, invoices, tax filings and business
            decisions.
          </li>
        </ul>
      </section>
      <section className="legal-section">
        <h2>Social media and campaigns</h2>
        <ul>
          <li>Connecting Facebook, Instagram or Google is optional. Black'N'Round posts only what you approve.</li>
          <li>You are responsible for the content you approve, and for following Meta's and Google's own terms.</li>
          <li>
            You can disconnect any account at any time; see <Link to="/data-deletion">Data deletion</Link>.
          </li>
        </ul>
      </section>
      <section className="legal-section">
        <h2>Acceptable use</h2>
        <ul>
          <li>Don't use Black'N'Round for anything unlawful, misleading or harmful.</li>
          <li>Don't try to break, overload, copy or resell the service, or access other dealers' data.</li>
          <li>Don't upload data you have no right to use.</li>
        </ul>
      </section>
      <section className="legal-section">
        <h2>Availability and support</h2>
        <p>
          We work to keep Black'N'Round available and secure, but it may sometimes be unavailable for maintenance or
          reasons outside our control. Support is available at{' '}
          <a href="mailto:contact@bayescompass.com">contact@bayescompass.com</a>.
        </p>
      </section>
      <section className="legal-section">
        <h2>Our intellectual property</h2>
        <p>
          Black'N'Round, its software, design and brand belong to Bayes Compass. You may use them only to run your business
          under these terms.
        </p>
      </section>
      <section className="legal-section">
        <h2>Limits of liability</h2>
        <p>
          Black'N'Round is provided "as is". To the extent the law allows, we are not liable for indirect or consequential
          losses, such as lost profits, and our total liability is limited to the fees you paid us in the 12 months before
          the claim. [CONFIRM WITH YOUR LAWYER]
        </p>
      </section>
      <section className="legal-section">
        <h2>Ending the agreement</h2>
        <p>
          You can cancel at any time from Settings or by writing to{' '}
          <a href="mailto:contact@bayescompass.com">contact@bayescompass.com</a>. We may suspend or end an account that
          breaks these terms, after notice where reasonable. After an account ends, you have 30 days to export your data;
          we then delete it as set out in <Link to="/data-deletion">Data deletion</Link>.
        </p>
      </section>
      <section className="legal-section">
        <h2>Governing law</h2>
        <p>These terms are governed by [GOVERNING LAW], and disputes go to the courts of [JURISDICTION].</p>
      </section>
      <section className="legal-section">
        <h2>Changes to these terms</h2>
        <p>
          If we change these terms, we will update the date above and tell you by email or in the app at least 30 days
          before significant changes take effect.
        </p>
      </section>
    </LegalLayout>
  )
}
