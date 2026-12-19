import { Link } from 'react-router-dom'
import { LegalLayout } from '../components/LegalLayout'

export function PrivacyPolicyPage() {
  return (
    <LegalLayout title="Privacy policy · Black'N'Round">
      <div className="legal-intro">
        <h1>Privacy policy</h1>
        <p className="legal-updated">Last updated: 14 December 2026</p>
        <p className="legal-lead">
          This policy explains what data Black'N'Round collects, why, who we share it with, and the choices you have.
        </p>
      </div>
      <section className="legal-section">
        <h2>Who we are</h2>
        <p>
          Black'N'Round is decision intelligence software for tire dealers, provided by Bayes Compass Private Limited (CIN
          U72100KL2026PTC101089) ("Bayes Compass", "we", "us"). Questions about this policy go to{' '}
          <a href="mailto:contact@bayescompass.com">contact@bayescompass.com</a>.
        </p>
      </section>
      <section className="legal-section">
        <h2>Who this policy covers</h2>
        <ul>
          <li>
            <b>Dealers and their staff</b> who sign up for and use Black'N'Round.
          </li>
          <li>
            <b>Dealers' customers</b> whose details a dealer records in Black'N'Round, such as on a sale.
          </li>
          <li>
            <b>People who interact with a dealer's social media</b>, such as by commenting on or messaging a dealer's
            Facebook Page or Instagram account, or reviewing the dealer on Google.
          </li>
        </ul>
        <p>
          For the data a dealer records about their own customers, the dealer decides what is collected and why, and we
          process it on the dealer's behalf. For dealer account data, we are responsible.
        </p>
      </section>
      <section className="legal-section">
        <h2>What we collect</h2>
        <ul>
          <li>
            <b>Account details:</b> name, business name, address, tax registration number, phone, email and login details.
          </li>
          <li>
            <b>Business records you enter or upload:</b> sales, invoices, purchase invoices, price lists, programs and
            rebates, stock, payments, cash and bank entries, and expenses.
          </li>
          <li>
            <b>Customer records you enter:</b> customer name, phone number, vehicle and purchase history.
          </li>
          <li>
            <b>Social media data, only if you connect an account:</b> your Facebook Page, Instagram business account and
            Google Business Profile identifiers, the access permissions you grant, your posts and their results, and the
            comments, messages and reviews they receive, including the name and public profile of the person who wrote
            them.
          </li>
          <li>
            <b>Usage data:</b> log-ins, actions in the app and device and browser details, used to keep the service secure
            and working.
          </li>
        </ul>
      </section>
      <section className="legal-section">
        <h2>How we use it</h2>
        <ul>
          <li>
            To run Black'N'Round for you: sales, purchases, programs and rebates, stock, customers, accounting exports,
            planning and reports.
          </li>
          <li>
            To read the documents you upload, such as invoices, price lists and program circulars, using automated tools
            including AI, so you don't have to type them in.
          </li>
          <li>To suggest and publish only the campaign posts you approve, to the accounts you connect, at the time you choose.</li>
          <li>
            To turn comments, messages and enquiries on your posts into leads in your account, and to let you reply to them
            and to reviews.
          </li>
          <li>To support you, keep the service secure, bill you for your subscription and meet our legal obligations.</li>
        </ul>
        <p>We do not sell personal data, and we do not use it for advertising.</p>
      </section>
      <section className="legal-section">
        <h2>Facebook, Instagram and Google</h2>
        <p>
          Connecting an account is optional, and you choose which Page, Instagram account or Business Profile to connect.
          We act on it only as described above, and you can disconnect at any time.
        </p>
        <p>
          Black'N'Round's use and transfer of information received from Google APIs will adhere to the{' '}
          <a href="https://developers.google.com/terms/api-services-user-data-policy">Google API Services User Data Policy</a>
          , including the Limited Use requirements. Data from Meta's platforms is used under{' '}
          <a href="https://developers.facebook.com/terms/">Meta's Platform Terms</a>.
        </p>
      </section>
      <section className="legal-section">
        <h2>Who we share it with</h2>
        <ul>
          <li>
            <b>Service providers</b> who run parts of Black'N'Round for us, such as cloud hosting, AI document reading,
            email and messaging, under contracts that limit them to providing that service.
          </li>
          <li>
            <b>Meta and Google,</b> only to publish and read the content of the accounts you connect.
          </li>
          <li>
            <b>Your accountant or others</b> when you export or send them reports.
          </li>
          <li>
            <b>Authorities</b> when the law requires it.
          </li>
        </ul>
      </section>
      <section className="legal-section">
        <h2>Where it is stored and how long</h2>
        <p>
          Your data is stored on secure cloud servers in [STORAGE REGION]. If you use Black'N'Round from another country,
          your data is transferred there with safeguards required by law. We keep it while your account is active. Business
          and tax records are kept for as long as the law requires.
        </p>
        <p>
          When you disconnect a social account, we remove its access immediately and delete its social data within 30 days.
          When you close your account, we delete your data within 90 days, except records the law requires us to keep. See{' '}
          <Link to="/data-deletion">Data deletion</Link>.
        </p>
      </section>
      <section className="legal-section">
        <h2>How we protect it</h2>
        <p>
          Data is encrypted in transit and at rest, access permissions to social accounts are stored encrypted, and staff
          access is limited to what is needed to support you.
        </p>
      </section>
      <section className="legal-section">
        <h2>Your rights</h2>
        <p>
          Depending on where you live, including under India's Digital Personal Data Protection Act, 2023, the EU and UK
          General Data Protection Regulation, and US state privacy laws, you can ask to see the personal data we hold about
          you, correct it, delete it, receive a copy, or withdraw consent you gave us. Write to{' '}
          <a href="mailto:contact@bayescompass.com">contact@bayescompass.com</a>. If you are a dealer's customer, you can
          also ask the dealer directly, and we will help them respond. We will not treat you differently for using these
          rights.
        </p>
      </section>
      <section className="legal-section">
        <h2>Grievance officer</h2>
        <p>
          [GRIEVANCE OFFICER NAME], Bayes Compass Private Limited, [REGISTERED OFFICE ADDRESS]. Email:{' '}
          <a href="mailto:contact@bayescompass.com">contact@bayescompass.com</a>. We acknowledge complaints promptly and
          resolve them within 90 days. If you are not satisfied, you may complain to the data protection authority where
          you live, such as the Data Protection Board of India.
        </p>
      </section>
      <section className="legal-section">
        <h2>Children</h2>
        <p>Black'N'Round is a business tool and is not meant for anyone under 18.</p>
      </section>
      <section className="legal-section">
        <h2>Changes to this policy</h2>
        <p>
          If we change this policy, we will update the date above and tell dealers by email or in the app before
          significant changes take effect.
        </p>
      </section>
    </LegalLayout>
  )
}
