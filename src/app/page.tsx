'use client'

import { useState, FormEvent } from 'react'

function FlameIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C12 2 7 8 7 13a5 5 0 0010 0c0-5-5-11-5-11zm0 14a2 2 0 01-2-2c0-2 2-5 2-5s2 3 2 5a2 2 0 01-2 2z" />
    </svg>
  )
}

function CheckIcon() {
  return (
    <svg className="w-5 h-5 text-emerald-600 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
    </svg>
  )
}

function WaitlistForm({ source, large }: { source: string; large?: boolean }) {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, source }),
      })
      if (res.ok) {
        setStatus('success')
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div className={`flex items-center gap-3 ${large ? 'text-lg' : 'text-base'} text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl px-5 py-4`}>
        <CheckIcon />
        <span>You&apos;re on the list! We&apos;ll be in touch when Hearth launches.</span>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className={`flex flex-col sm:flex-row gap-3 w-full ${large ? 'max-w-lg' : 'max-w-md'}`}>
      <input
        type="email"
        required
        value={email}
        onChange={e => setEmail(e.target.value)}
        placeholder="you@example.com"
        className={`flex-1 rounded-xl border border-slate-200 bg-white px-4 ${large ? 'py-4 text-base' : 'py-3 text-sm'} text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-600 focus:border-transparent shadow-sm`}
      />
      <button
        type="submit"
        disabled={status === 'loading'}
        className={`rounded-xl bg-emerald-700 text-white font-semibold px-6 ${large ? 'py-4 text-base' : 'py-3 text-sm'} hover:bg-emerald-800 transition-colors shadow-sm disabled:opacity-60 whitespace-nowrap`}
      >
        {status === 'loading' ? 'Joining...' : 'Join the waitlist'}
      </button>
    </form>
  )
}

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-slate-900">

      {/* Nav */}
      <nav className="border-b border-slate-100 bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FlameIcon className="w-7 h-7 text-amber-500" />
            <span className="text-xl font-bold text-slate-900 tracking-tight">Hearth</span>
          </div>
          <a href="#waitlist" className="rounded-lg bg-emerald-700 text-white text-sm font-semibold px-4 py-2 hover:bg-emerald-800 transition-colors">
            Join waitlist
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-20 pb-24 px-4 sm:px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-sm font-medium px-4 py-2 mb-8">
            <span>🇦🇺</span>
            <span>Coming to Australia — join the waitlist</span>
          </div>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-slate-900 leading-tight tracking-tight mb-6">
            Finally, you&apos;re both<br className="hidden sm:block" />
            <span className="text-emerald-700"> on the same page.</span>
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed">
            Hearth connects every Australian bank account, investment, and subscription into one shared view — for you and your partner. Know exactly where your household money goes.
          </p>
          <div className="flex justify-center mb-4" id="waitlist">
            <WaitlistForm source="hero" large />
          </div>
          <p className="text-sm text-slate-400">Free trial when we launch. No credit card required.</p>
        </div>
      </section>

      {/* Stats strip */}
      <div className="bg-slate-50 border-y border-slate-100 py-6 px-4">
        <div className="max-w-4xl mx-auto flex flex-wrap justify-center gap-8 text-sm text-slate-500 text-center">
          {[
            { stat: '100+', label: 'Australian banks supported' },
            { stat: '1', label: 'subscription for the whole household' },
            { stat: '0', label: 'ads. Ever.' },
            { stat: '🔒', label: 'Bank-grade encryption' },
          ].map(({ stat, label }) => (
            <div key={label}>
              <span className="block text-2xl font-bold text-slate-800">{stat}</span>
              {label}
            </div>
          ))}
        </div>
      </div>

      {/* Problem */}
      <section className="py-24 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Managing money as a couple is harder than it should be.</h2>
            <p className="text-lg text-slate-500">Sound familiar?</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                emoji: '🏦',
                title: 'Accounts everywhere',
                body: "CommBank, ANZ, Westpac, ING, a credit card, a super fund, maybe a brokerage. No single view of where you actually stand.",
              },
              {
                emoji: '👤',
                title: 'Built for one person',
                body: "Every finance app treats money as a solo sport. There's no shared view, no household perspective — just your accounts, not both of yours.",
              },
              {
                emoji: '💸',
                title: '"Wait, we pay for that?"',
                body: "Subscriptions multiply silently. Two Spotify accounts. A gym nobody goes to. A streaming service you both forgot about.",
              },
            ].map(card => (
              <div key={card.title} className="bg-slate-50 rounded-2xl p-8 border border-slate-100">
                <div className="text-4xl mb-4">{card.emoji}</div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{card.title}</h3>
                <p className="text-slate-500 leading-relaxed">{card.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 px-4 sm:px-6 bg-emerald-700">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Hearth changes that.</h2>
            <p className="text-lg text-emerald-200 max-w-xl mx-auto">One app, built for how Australian households actually live.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { icon: '🏠', title: 'Household mode', body: "One subscription covers both of you. Two logins, one shared view of every account, transaction, and goal. Finally on the same page." },
              { icon: '🏦', title: 'All your banks, connected', body: "Links to 100+ Australian banks via Open Banking — no passwords shared. CommBank, ANZ, Westpac, ING, Macquarie, and more." },
              { icon: '📋', title: 'Subscription audit', body: "Automatically detects recurring charges and surfaces ones that look unused. See everything you're paying for, side by side." },
              { icon: '📊', title: 'Spending clarity', body: "Know where your household money goes — by category, by month, by person. Clean charts, no jargon, actionable insights." },
              { icon: '💰', title: 'Net worth tracker', body: "Bank accounts, property equity, investments, and super — all in one number that updates automatically." },
              { icon: '🎯', title: 'Shared goals', body: "Set savings goals together — holiday fund, home deposit, emergency buffer. Track progress with both incomes working toward the same target." },
            ].map(f => (
              <div key={f.title} className="bg-emerald-800/40 rounded-2xl p-8 border border-emerald-600/30">
                <div className="text-3xl mb-4">{f.icon}</div>
                <h3 className="text-lg font-bold text-white mb-2">{f.title}</h3>
                <p className="text-emerald-200 leading-relaxed">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Up and running in minutes.</h2>
            <p className="text-lg text-slate-500">No spreadsheets. No manual entry. No drama.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { step: '01', title: 'Connect your accounts', body: 'Securely link your Australian bank accounts via Open Banking. 100+ institutions supported. Your passwords never leave your bank.' },
              { step: '02', title: 'Invite your partner', body: 'Send an invite with one tap. Your partner connects their accounts and you both see a combined household view immediately.' },
              { step: '03', title: 'Get clarity', body: "Hearth categorises your spending, surfaces your subscriptions, and shows your household net worth — automatically." },
            ].map(step => (
              <div key={step.step}>
                <div className="text-5xl font-black text-slate-100 mb-4">{step.step}</div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{step.title}</h3>
                <p className="text-slate-500 leading-relaxed">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-24 px-4 sm:px-6 bg-slate-50">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Simple, honest pricing.</h2>
          <p className="text-lg text-slate-500 mb-12">One plan. Both of you. No hidden fees, no ads, no upsells.</p>
          <div className="bg-white rounded-3xl border border-slate-200 p-10 shadow-sm max-w-sm mx-auto">
            <div className="flex items-center gap-2 justify-center mb-6">
              <FlameIcon className="w-8 h-8 text-amber-500" />
              <span className="text-2xl font-bold">Hearth</span>
            </div>
            <div className="mb-2">
              <span className="text-5xl font-black text-slate-900">~$12</span>
              <span className="text-slate-500 ml-1">/ household / month</span>
            </div>
            <p className="text-sm text-slate-400 mb-8">Exact pricing confirmed at launch</p>
            <ul className="text-left space-y-3 mb-8">
              {[
                'Two logins — covers the whole household',
                '100+ Australian bank connections',
                'Automatic subscription detection',
                'Shared spending & net worth view',
                'Shared savings goals',
                'Monthly household digest email',
                'No ads. No data selling. Ever.',
              ].map(item => (
                <li key={item} className="flex items-start gap-3 text-sm text-slate-700">
                  <CheckIcon />
                  {item}
                </li>
              ))}
            </ul>
            <a href="#waitlist" className="block w-full text-center rounded-xl bg-emerald-700 text-white font-semibold py-4 hover:bg-emerald-800 transition-colors">
              Join the waitlist
            </a>
          </div>
        </div>
      </section>

      {/* Comparison table */}
      <section className="py-24 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Why not just use what already exists?</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="text-left py-4 pr-6 font-semibold text-slate-700 w-48"></th>
                  <th className="text-center py-4 px-4 font-semibold text-emerald-700">Hearth</th>
                  <th className="text-center py-4 px-4 font-semibold text-slate-500">WeMoney</th>
                  <th className="text-center py-4 px-4 font-semibold text-slate-500">PocketSmith</th>
                  <th className="text-center py-4 px-4 font-semibold text-slate-500">Gather</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {[
                  ['Couples / household mode', true, false, false, false],
                  ['Australian bank feeds', true, true, true, true],
                  ['Subscription detection', true, false, false, false],
                  ['Shared savings goals', true, false, false, false],
                  ['No ads or referral fees', true, false, true, true],
                  ['Web + mobile', true, true, true, false],
                  ['CSV fallback import', true, false, true, false],
                ].map(([feature, ...values]) => (
                  <tr key={String(feature)}>
                    <td className="py-4 pr-6 text-slate-700 font-medium">{feature}</td>
                    {values.map((v, i) => (
                      <td key={i} className="text-center py-4 px-4">
                        {v
                          ? <span className={`text-lg ${i === 0 ? 'text-emerald-600' : 'text-slate-400'}`}>✓</span>
                          : <span className="text-slate-200 text-lg">✗</span>
                        }
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-4 sm:px-6 bg-emerald-700 text-center">
        <div className="max-w-2xl mx-auto">
          <FlameIcon className="w-12 h-12 text-amber-400 mx-auto mb-6" />
          <h2 className="text-4xl font-bold text-white mb-4">Be first through the door.</h2>
          <p className="text-lg text-emerald-200 mb-10">
            Hearth is launching in Australia soon. Early waitlist members get priority access, founding member pricing, and a longer free trial.
          </p>
          <div className="flex justify-center">
            <WaitlistForm source="footer" large />
          </div>
          <p className="text-sm text-emerald-300 mt-4">No spam. Just a heads-up when we launch.</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-100 py-10 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <FlameIcon className="w-5 h-5 text-amber-500" />
            <span className="font-bold text-slate-800">Hearth</span>
          </div>
          <p className="text-sm text-slate-400">© {new Date().getFullYear()} Hearth. Built in Australia 🇦🇺</p>
          <a href="mailto:hello@hearth.money" className="text-sm text-slate-400 hover:text-slate-700 transition-colors">
            hello@hearth.money
          </a>
        </div>
      </footer>

    </div>
  )
}
