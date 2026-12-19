import { useCallback, useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { BookingDialog } from '../components/BookingDialog'
import { Icon, type IconName } from '../components/Icon'
import { Logo } from '../components/Logo'
import { useDocumentTitle } from '../hooks/useDocumentTitle'
import '../styles/product.css'

const challenges: Array<{ icon: IconName; title: string; text: string }> = [
  { icon: 'document', title: 'Manual data entry', text: 'Invoices, price lists, programs typed by hand.' },
  { icon: 'cart', title: 'Margin leaks', text: 'Tiers missed, claims lost, landed cost unknown.' },
  { icon: 'home', title: 'Stock imbalance', text: 'Slow sizes pile up, fast ones run out.' },
  { icon: 'people', title: 'Weak clienteling', text: 'No history, no follow-up. Customers drift away.' },
  { icon: 'tag', title: 'Hidden profitability', text: 'No one knows which size or brand earns.' },
]

const todayItems = [
  'Invoices, price lists and programs typed by hand',
  'Tiers missed and rebates never claimed',
  'Slow sizes pile up while fast ones run out',
  'Customers leave and nobody follows up',
  'Gut feel on which brand really earns',
]

const afterItems = [
  'AI reads invoices, price lists and program circulars',
  'Every tier on track, every rebate collected',
  'Right sizes in stock, and what to buy this week',
  'Who to call today, and the right tire for each customer',
  'Real profit by size and brand, on every sale',
]

const features: Array<{ icon: IconName; title: string; text: string; featured?: boolean; soon?: boolean }> = [
  { icon: 'tag', title: 'Real profits', text: 'Size-wise and brand-wise, after programs and rebates.', featured: true },
  { icon: 'chat', title: 'Conversational agent', text: 'Ask or update by chat: “Michelin +3% from Jan 1”.' },
  { icon: 'document', title: 'Auto data capture', text: 'AI reads invoices, price lists and program circulars.' },
  { icon: 'box', title: 'Price grids', text: 'Brand × size grid with true landed cost.' },
  { icon: 'clock', title: 'Price shocks', text: 'See a rise coming; buy ahead and know the saving.' },
  { icon: 'check', title: 'Programs and rebates', text: 'Every tier on track, every rebate collected.' },
  { icon: 'receipt', title: 'Smart clienteling', text: 'Fast billing; the right tire for each customer.' },
  { icon: 'people', title: 'Intelligent CRM', text: 'Who to call, plus market insights on competitors and brands.' },
  { icon: 'phone', title: 'Demand capture', text: 'Every walk-away recorded and turned into the right stock.' },
  { icon: 'home', title: 'Optimized inventory', text: 'Right sizes in stock, less cash in slow and aging tires.' },
  { icon: 'cart', title: 'Smart buying and orders', text: 'What to buy this week; orders typed, sent, tracked.' },
  { icon: 'box', title: 'Simulation and planning', text: 'Plan sales, profit and cash before you spend.' },
  {
    icon: 'book',
    title: 'Accounting, done',
    text: 'Sales, purchases, payments, cash and bank in one place, exported clean to your accounting software.',
  },
  {
    icon: 'megaphone',
    title: 'Campaigns and leads',
    text: 'Agents plan posts around seasons, holidays and local events; you approve, they post to Instagram, Facebook and Google, and every enquiry comes back as a lead.',
    soon: true,
  },
]

const questions: Array<{ icon: IconName; title: string; items: string[] }> = [
  {
    icon: 'tag',
    title: 'Real profit',
    items: [
      'Which sizes and brands really make money after programs and rebates?',
      'Which tires are we selling below true landed cost?',
      'How has margin moved this month, brand by brand?',
      'Who on the counter is discounting too much?',
    ],
  },
  {
    icon: 'cart',
    title: 'Buying, programs and rebates',
    items: [
      'Which program tiers are we close to, and how many more tires to reach the next one?',
      'Which rebates and claims are still not collected?',
      'Is a price rise coming, and how much should we buy ahead?',
      'Which supplier gives the best landed cost for this size?',
    ],
  },
  {
    icon: 'home',
    title: 'Inventory',
    items: [
      'Which sizes will run out in the next two weeks?',
      'Which tires have sat for more than 90 days, and how much cash is stuck in them?',
      'What should we buy this week, and from whom?',
      'Is the stock in the right store or warehouse?',
    ],
  },
  {
    icon: 'people',
    title: 'Customers',
    items: [
      "How many regular customers haven't been back in more than 6 months?",
      'Which customers are due for new tires or a service now?',
      'How do our customers group by behaviour: frequent, fleet, price-driven, one-time?',
      'Who should we call today, and with what offer?',
    ],
  },
  {
    icon: 'phone',
    title: 'Demand',
    items: [
      "What did customers ask for that we didn't have?",
      'How many walk-aways this week, and what did they cost us?',
      'Which sizes are growing in demand in our area?',
    ],
  },
  {
    icon: 'clock',
    title: 'Planning',
    items: [
      'What will sales, profit and cash look like next quarter?',
      'Can we afford this stock order?',
      'What happens to profit if a brand raises prices by 3%?',
    ],
  },
]

const inputs: Array<{ icon: IconName; text: string }> = [
  { icon: 'document', text: 'Invoices and price lists' },
  { icon: 'tag', text: 'Program and rebate circulars' },
  { icon: 'receipt', text: 'Every sale and every walk-away' },
  { icon: 'people', text: 'Customer history' },
  { icon: 'chat', text: 'Updates by chat' },
  { icon: 'clock', text: 'Seasons, holidays and local events' },
]

const outputs: Array<{ icon: IconName; text: string }> = [
  { icon: 'tag', text: 'Real profit by size and brand' },
  { icon: 'check', text: 'Tiers and rebates to chase' },
  { icon: 'cart', text: 'What to buy this week' },
  { icon: 'phone', text: 'Who to call today' },
  { icon: 'clock', text: 'Sales, profit and cash plan' },
  { icon: 'book', text: 'Books ready for your accountant' },
  { icon: 'megaphone', text: 'Campaigns ready to approve' },
]

const outcomes = [
  { title: 'Higher revenue and profit', text: 'Fewer walk-aways, real margin by size and brand.' },
  { title: 'Smarter decisions', text: 'Backed by your data and market insight.' },
  { title: 'Optimized inventory', text: 'Right sizes, less cash in stock.' },
  { title: 'Customer retention and satisfaction', text: 'Right tire, follow-ups on time.' },
  { title: 'Productivity', text: 'Hours back every week.' },
]

export function ProductPage() {
  useDocumentTitle("Black'N'Round: decision intelligence for multi-brand tire dealers")
  const location = useLocation()
  const navigate = useNavigate()
  const [manualBooking, setManualBooking] = useState(false)
  const bookingOpen = manualBooking || location.hash === '#book'
  const closeBooking = useCallback(() => {
    setManualBooking(false)
    if (location.hash === '#book') {
      navigate({ pathname: location.pathname, search: location.search }, { replace: true })
    }
  }, [location.hash, location.pathname, location.search, navigate])

  useEffect(() => {
    if (location.hash && location.hash !== '#book') {
      const target = document.querySelector(location.hash)
      target?.scrollIntoView()
    }
  }, [location.hash])

  function openBooking() {
    setManualBooking(true)
  }

  return (
    <div className="product-page">
      <div className="product-nav">
        <div className="product-nav-inner">
          <a href="#top" className="product-logo-link">
            <Logo alt="Black'N'Round, Reimagining Tyre Retailing" className="product-logo" />
          </a>
          <nav className="product-nav-links" aria-label="Product">
            <a href="#challenge" className="bnr-navlink">
              The challenge
            </a>
            <a href="#features" className="bnr-navlink">
              Features
            </a>
            <a href="#questions" className="bnr-navlink">
              Questions it answers
            </a>
            <a href="#outcome" className="bnr-navlink">
              Outcome
            </a>
            <button type="button" className="btn-demo btn-demo-nav" onClick={openBooking}>
              Book a free demo
            </button>
          </nav>
        </div>
      </div>

      <header className="hero" id="top">
        <div className="hero-inner">
          <div className="hero-copy">
            <p className="eyebrow eyebrow-muted">Decision intelligence for multi-brand tire dealers</p>
            <h1>
              Your entire tire business.
              <br />
              <span>One smart system.</span>
            </h1>
            <p className="hero-lead">Makes you money on every tire you sell and every tire you buy.</p>
            <div className="hero-actions">
              <button type="button" className="btn-demo btn-demo-lg" onClick={openBooking}>
                Book a free demo for your store
              </button>
              <a href="#features" className="btn-ghost">
                See what it does
              </a>
            </div>
          </div>
          <div className="sale-card" role="img" aria-label="Illustration of real profit shown on a sale">
            <div className="sale-card-head">
              <span>This sale</span>
              <span className="pill">Real profit, live</span>
            </div>
            <div className="sale-rows">
              <div className="sale-row">
                <span>Tire</span>
                <span>Size × brand</span>
              </div>
              <div className="sale-row">
                <span>Your selling price</span>
                <span>At the counter</span>
              </div>
              <div className="sale-row">
                <span>True landed cost</span>
                <span>After programs and rebates</span>
              </div>
              <div className="sale-row">
                <span>Rebates still to collect</span>
                <span>On track</span>
              </div>
            </div>
            <div className="sale-profit">
              <span>Real profit on this sale</span>
              <div className="sale-bar">
                <div className="sale-bar-fill" />
              </div>
            </div>
          </div>
        </div>
      </header>

      <section className="section challenge" id="challenge">
        <div className="section-head">
          <p className="eyebrow eyebrow-accent">01 · The challenge</p>
          <h2>Multi-brand tire dealers run on fragmented, manual decisions.</h2>
        </div>
        <div className="card-grid">
          {challenges.map((item) => (
            <article className="challenge-card" key={item.title}>
              <div className="icon-tile">
                <Icon name={item.icon} size={22} />
              </div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section profits">
        <div className="section-head">
          <p className="eyebrow eyebrow-accent">Real profits</p>
          <h2>Which tires actually make you money?</h2>
          <p className="section-copy">
            The invoice price is not what a tire really cost you. Black'N'Round takes every program and rebate off it to
            find the true landed cost, then shows your real profit, size by size and brand by brand.
          </p>
        </div>
        <div
          className="profit-chart"
          role="img"
          aria-label="Illustration: invoice price minus programs and rebates gives true landed cost; selling price minus true landed cost is real profit"
        >
          <div className="bar-row">
            <div className="bnr-barlabel">
              <span>1. The supplier's invoice</span>
              <span>What most dealers think a tire costs</span>
            </div>
            <div className="bar-track">
              <div className="bar-seg bar-invoice">Invoice price</div>
            </div>
          </div>
          <div className="bar-row">
            <div className="bnr-barlabel">
              <span>2. After programs and rebates</span>
              <span>What Black'N'Round works out</span>
            </div>
            <div className="bar-track">
              <div className="bar-seg bar-cost">True landed cost</div>
              <div className="bar-seg bar-program">Program</div>
              <div className="bar-seg bar-rebate">Rebate</div>
            </div>
          </div>
          <div className="bar-row">
            <div className="bnr-barlabel">
              <span>3. At your counter</span>
              <span>Your selling price</span>
            </div>
            <div className="bar-track">
              <div className="bar-seg bar-cost">True landed cost</div>
              <div className="bar-seg bar-profit">Real profit</div>
              <div className="bar-rest" />
            </div>
          </div>
          <div className="legend">
            <span>
              <span className="swatch" style={{ background: '#F7B58A' }} />
              Program you can claim
            </span>
            <span>
              <span className="swatch" style={{ background: '#F26B1D' }} />
              Rebate and real profit: money you keep
            </span>
            <span>Illustration, not to scale</span>
          </div>
        </div>
      </section>

      <section className="section before-after">
        <div className="section-head">
          <p className="eyebrow eyebrow-accent">Before and after</p>
          <h2>What changes on day one?</h2>
        </div>
        <div className="compare-row">
          <div className="compare-card compare-today">
            <h3>Today</h3>
            {todayItems.map((item) => (
              <div className="compare-item" key={item}>
                <Icon name="close" stroke="#8A8A8A" />
                <span>{item}</span>
              </div>
            ))}
          </div>
          <div className="bnr-arrow">
            <Icon name="arrow" size={32} />
          </div>
          <div className="compare-card compare-after">
            <h3>
              With Black'N'<span style={{ color: '#F26B1D' }}>Round</span>
            </h3>
            {afterItems.map((item) => (
              <div className="compare-item" key={item}>
                <Icon name="check" stroke="#F26B1D" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="features" id="features">
        <div className="section-inner">
          <div className="section-head">
            <p className="eyebrow eyebrow-orange">02 · Our features</p>
            <h2>An intelligent system where knowledge compounds with every update.</h2>
          </div>
          <div className="card-grid">
            {features.map((item) => (
              <article className={`feature-card${item.featured ? ' featured' : ''}`} key={item.title}>
                <div className="feature-icon">
                  <Icon name={item.icon} stroke="#F26B1D" />
                </div>
                <div className="feature-body">
                  <div className="feature-title">
                    <h3>{item.title}</h3>
                    {item.soon ? <span className="coming-soon">Coming soon</span> : null}
                  </div>
                  <p>{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section questions" id="questions">
        <div className="section-head">
          <p className="eyebrow eyebrow-accent">Research questions</p>
          <h2>The questions you ask every day, answered from your own data.</h2>
          <p className="section-copy">
            Every screen in Black'N'Round starts with a question a dealer actually asks, and answers it from your
            invoices, sales and customer history.
          </p>
        </div>
        <div className="card-grid">
          {questions.map((group) => (
            <article className="question-card" key={group.title}>
              <div className="question-head">
                <div className="icon-tile">
                  <Icon name={group.icon} />
                </div>
                <h3>{group.title}</h3>
              </div>
              {group.items.map((item, index) => (
                <div className="question-item" key={item}>
                  <span className="question-num">{index + 1}</span>
                  <span>{item}</span>
                </div>
              ))}
            </article>
          ))}
        </div>
      </section>

      <section className="section how">
        <div className="section-head">
          <p className="eyebrow eyebrow-accent">How it works</p>
          <h2>How does it know what to tell you?</h2>
          <p className="section-copy">
            Everything you buy, sell and hear goes into one record. Every update makes the next answer sharper.
          </p>
        </div>
        <div
          className="flow"
          role="img"
          aria-label="Invoices, circulars, sales, walk-aways, customer history and chat updates go into Black'N'Round; out come real profit, rebates to chase, what to buy, who to call and a sales and cash plan"
        >
          <div className="flow-col">
            <span className="flow-label">What goes in</span>
            {inputs.map((item) => (
              <div className="flow-item" key={item.text}>
                <Icon name={item.icon} size={22} />
                <span>{item.text}</span>
              </div>
            ))}
          </div>
          <div className="bnr-arrow">
            <Icon name="arrow" size={32} />
          </div>
          <div className="flow-brand">
            <Logo alt="Black'N'Round" />
            <span>One record for every tire bought and sold</span>
          </div>
          <div className="bnr-arrow">
            <Icon name="arrow" size={32} />
          </div>
          <div className="flow-col">
            <span className="flow-label">What you get out</span>
            {outputs.map((item) => (
              <div className="flow-item" key={item.text}>
                <Icon name={item.icon} size={22} />
                <span>{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="outcome" id="outcome">
        <div className="section-inner">
          <div className="outcome-head">
            <div className="section-head">
              <p className="eyebrow eyebrow-orange">03 · Business outcome</p>
              <h2>What's in it for your store?</h2>
            </div>
            <span className="outcome-payoff">Pays for itself within months</span>
          </div>
          <div className="card-grid">
            {outcomes.map((item) => (
              <article className="outcome-card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
          <p className="outcome-note">
            In your demo we work these out on your own invoices, so you see what you'd keep before you sign up.
          </p>
        </div>
      </section>

      <section className="start" id="start">
        <div className="section-inner">
          <div className="section-head">
            <p className="eyebrow eyebrow-accent">How it starts</p>
            <h2>How fast can I start?</h2>
          </div>
          <div className="start-row">
            <article className="start-card">
              <div className="start-num">1</div>
              <h3>Sign up</h3>
              <p>
                Black'N'Round runs in the browser on your counter computer, tablet and phone. Nothing to install.
              </p>
            </article>
            <div className="bnr-arrow">
              <Icon name="arrow" size={32} />
            </div>
            <article className="start-card">
              <div className="start-num">2</div>
              <h3>Bring your invoices and price lists</h3>
              <p>
                Upload your own invoices, price lists and program circulars. Every dealer's terms are different, so we
                start from yours.
              </p>
            </article>
            <div className="bnr-arrow">
              <Icon name="arrow" size={32} />
            </div>
            <article className="start-card">
              <div className="start-num">3</div>
              <h3>See real profit on every sale</h3>
              <p>Every sale shows what you really earn, and your accountant gets clean exports for the books.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="data-section" id="data">
        <div className="data-card">
          <h2>Your data stays yours</h2>
          <p>
            When you connect your Instagram, Facebook Page or Google Business Profile, Black'N'Round reads your own posts,
            comments, messages, reviews and their results, and publishes only the posts you approve. Comments and messages
            become leads in your account. We never sell or share your data.
          </p>
          <p>Disconnect any time in Settings, and your social data is deleted within 30 days.</p>
          <div className="data-links">
            <Link to="/privacy-policy">Privacy policy</Link>
            <Link to="/terms-of-service">Terms of service</Link>
            <Link to="/data-deletion">Data deletion</Link>
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="cta-inner">
          <div className="cta-copy">
            <h2>Book a free demo for your store</h2>
            <p>Send us a few invoices and your price list, and we'll show you real profit on your own tires.</p>
            <a className="mail" href="mailto:contact@bayescompass.com">
              contact@bayescompass.com
            </a>
          </div>
          <button type="button" className="btn-demo btn-demo-lg" onClick={openBooking}>
            Book a free demo
          </button>
        </div>
      </section>

      <footer className="product-footer">
        <div className="product-footer-inner">
          <span>
            A product of <b>Bayes Compass</b>, a Decision Science company
          </span>
          <nav className="product-footer-links" aria-label="Footer">
            <a href="https://bayescompass.com">bayescompass.com</a>
            <Link to="/privacy-policy">Privacy</Link>
            <Link to="/terms-of-service">Terms</Link>
            <Link to="/data-deletion">Data deletion</Link>
          </nav>
        </div>
      </footer>

      {bookingOpen ? <BookingDialog open onClose={closeBooking} /> : null}
    </div>
  )
}
