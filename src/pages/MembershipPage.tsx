import { NewsletterSignup } from '../components/NewsletterSignup'

export function MembershipPage() {
  return (
    <main className="page">
      <section className="card">
        <div className="kicker">Membership</div>
        <h1 className="serif" style={{ marginTop: 0 }}>
          For thinkers, schools, and homeschools
        </h1>
        <p>
          Free members can submit essays to compete for and win the weekly contests. Paying members
          receive human feedback in the Tinker Repair Shop, plus the curriculum and how-to materials.
        </p>
      </section>
      <section className="grid-2">
        <article className="card">
          <div className="kicker">One year</div>
          <h2 className="serif">$99 / year</h2>
          <p>One-time payment for a year of Feedback Area access, curriculum, and how-to materials.</p>
        </article>
        <article className="card">
          <div className="kicker">Lifetime</div>
          <h2 className="serif">$299 lifetime</h2>
          <p>One-time payment for lifetime access for individuals, schools, and homeschools.</p>
        </article>
      </section>
      <section className="card">
        <h2 className="serif" style={{ marginTop: 0 }}>
          Curriculum and how-to
        </h2>
        <p className="muted">
          Paying members receive the Pivotal Human Academy how-to materials: how to think before
          writing, how to keep a weekly repetition rhythm, and how to use handwriting as a craft.
          Stripe checkout can be wired later; until then, an admin can mark a thinker as a Paying
          Member from the Admin Review Desk.
        </p>
      </section>
      <NewsletterSignup />
    </main>
  )
}
