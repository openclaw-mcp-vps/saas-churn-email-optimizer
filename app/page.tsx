export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold uppercase tracking-widest">
          SaaS Retention Tool
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-5">
          Stop Losing Customers.<br />
          <span className="text-[#58a6ff]">Optimize Every Cancellation Email.</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          ChurnShield intercepts cancellation requests and automatically A/B tests retention emails and discount offers — so you keep more customers without lifting a finger.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start Retaining Customers — $15/mo
        </a>
        <p className="mt-3 text-xs text-[#6e7681]">No credit card required for trial. Cancel anytime.</p>

        {/* Stats row */}
        <div className="mt-14 grid grid-cols-3 gap-6 border border-[#30363d] rounded-xl bg-[#161b22] p-6">
          <div>
            <p className="text-2xl font-bold text-white">38%</p>
            <p className="text-xs text-[#8b949e] mt-1">Avg. churn reduction</p>
          </div>
          <div className="border-x border-[#30363d]">
            <p className="text-2xl font-bold text-white">2 min</p>
            <p className="text-xs text-[#8b949e] mt-1">Setup time</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-white">∞</p>
            <p className="text-xs text-[#8b949e] mt-1">A/B test variants</p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="border border-[#58a6ff] rounded-2xl bg-[#161b22] p-8 text-center shadow-lg shadow-[#58a6ff]/10">
          <p className="text-sm font-semibold text-[#58a6ff] uppercase tracking-widest mb-2">Growth</p>
          <p className="text-5xl font-extrabold text-white mb-1">$15</p>
          <p className="text-[#8b949e] text-sm mb-6">per month</p>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              "Unlimited A/B test variants",
              "Automated retention email sequences",
              "Discount offer engine",
              "Real-time conversion dashboard",
              "Integrates with Stripe, Paddle & more",
              "Email support"
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span className="text-[#c9d1d9]">{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg text-sm transition-colors"
          >
            Get Started Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {[
            {
              q: "How does ChurnShield integrate with my SaaS?",
              a: "ChurnShield connects via a simple webhook or our native Stripe integration. Once connected, it automatically intercepts cancellation events and triggers your retention flows — no code changes needed."
            },
            {
              q: "How does the A/B testing work?",
              a: "When a cancellation is detected, ChurnShield randomly assigns the customer to a variant — different email copy, subject lines, or discount amounts. It tracks opens, clicks, and whether the customer retained, then surfaces the winning variant."
            },
            {
              q: "Can I cancel my ChurnShield subscription?",
              a: "Yes, anytime from your billing dashboard. There are no long-term contracts. If you cancel, your account stays active until the end of the billing period."
            }
          ].map(({ q, a }) => (
            <div key={q} className="border border-[#30363d] rounded-xl bg-[#161b22] p-5">
              <p className="font-semibold text-white mb-2">{q}</p>
              <p className="text-sm text-[#8b949e] leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-6 text-xs text-[#6e7681]">
        © {new Date().getFullYear()} ChurnShield. All rights reserved.
      </footer>
    </main>
  );
}
