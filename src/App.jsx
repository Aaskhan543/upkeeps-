import { useEffect, useState } from "react"
const services = [
  { name: 'Plumber', icon: '🔧', description: 'Pipes, taps & leaks' },
  { name: 'Electrician', icon: '⚡', description: 'Wiring & repairs' },
  { name: 'Carpenter', icon: '🪚', description: 'Furniture & fittings' },
  { name: 'AC Technician', icon: '❄️', description: 'AC service & repair' },
]

function App() {
  const [selectedService, setSelectedService] = useState(null)
  const [requestMessage, setRequestMessage] = useState('')
  const [showTrustedWorkers, setShowTrustedWorkers] = useState(false)
  const [trustedWorkers, setTrustedWorkers] = useState(() => {
    try {
      const savedWorkers = JSON.parse(localStorage.getItem('upkeepsTrustedWorkers') ?? '[]')
      return Array.isArray(savedWorkers) ? savedWorkers : []
    } catch {
      return []
    }
  })
  const [nextWorkerId, setNextWorkerId] = useState(() => (
    trustedWorkers.reduce((highestId, worker) => Math.max(highestId, Number(worker.id) || 0), 0) + 1
  ))

  useEffect(() => {
    localStorage.setItem('upkeepsTrustedWorkers', JSON.stringify(trustedWorkers))
  }, [trustedWorkers])
  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Navigation */}
      <header className="border-b border-slate-100 bg-white">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 lg:px-8">
          <a href="#" className="text-2xl font-extrabold tracking-tight text-blue-700">
            Upkeeps<span className="text-orange-500">.</span>
          </a>

          <div className="hidden items-center gap-8 md:flex">
            <a href="#services" className="text-sm font-medium text-slate-600 hover:text-blue-700">
              Services
            </a>
            <a href="#how-it-works" className="text-sm font-medium text-slate-600 hover:text-blue-700">
              How it works
            </a>
            <a href="#workers" className="text-sm font-medium text-slate-600 hover:text-blue-700">
              For workers
            </a>
          </div>

          <button className="rounded-full border border-slate-200 px-5 py-2.5 text-sm font-semibold transition hover:bg-slate-50">
            Login
          </button>
        </nav>
      </header>

      {showTrustedWorkers ? (
        <main>
          <section className="mx-auto max-w-7xl px-5 py-12 lg:px-8 lg:py-16">
            <button
              type="button"
              onClick={() => setShowTrustedWorkers(false)}
              className="mb-8 inline-flex items-center gap-2 font-semibold text-blue-700 hover:text-blue-800"
            >
              <span aria-hidden="true">←</span> Back to homepage
            </button>

            <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12">
              <section aria-labelledby="trusted-workers-heading">
                <p className="text-sm font-bold uppercase tracking-wider text-blue-700">Your personal list</p>
                <h1 id="trusted-workers-heading" className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                  My Trusted Workers
                </h1>
                <p className="mt-3 max-w-xl leading-7 text-slate-600">
                  Keep the local professionals you trust close at hand. This list is private to you in this session; adding someone here does not register them with Upkeeps.
                </p>

                <form
                  className="mt-8 rounded-2xl border border-slate-100 bg-white p-6 shadow-lg shadow-blue-900/5 sm:p-7"
                  onSubmit={(event) => {
                    event.preventDefault()
                    const formData = new FormData(event.currentTarget)
                    const worker = {
                      id: nextWorkerId,
                      name: String(formData.get('workerName')).trim(),
                      phone: String(formData.get('workerPhone')).trim(),
                      category: String(formData.get('workerCategory')),
                    }

                    setTrustedWorkers((currentWorkers) => [...currentWorkers, worker])
                    setNextWorkerId((currentId) => currentId + 1)
                    event.currentTarget.reset()
                  }}
                >
                  <h2 className="text-xl font-bold text-slate-900">Add Trusted Worker</h2>
                  <div className="mt-5 space-y-4">
                    <div>
                      <label htmlFor="worker-name" className="mb-2 block text-sm font-semibold text-slate-700">
                        Worker&apos;s name
                      </label>
                      <input
                        id="worker-name"
                        name="workerName"
                        type="text"
                        required
                        autoComplete="name"
                        className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                        placeholder="e.g. Ravi Kumar"
                      />
                    </div>

                    <div>
                      <label htmlFor="worker-phone" className="mb-2 block text-sm font-semibold text-slate-700">
                        10-digit Indian mobile number
                      </label>
                      <input
                        id="worker-phone"
                        name="workerPhone"
                        type="tel"
                        inputMode="numeric"
                        autoComplete="tel-national"
                        required
                        pattern="[6-9][0-9]{9}"
                        maxLength="10"
                        title="Enter a 10-digit Indian mobile number starting with 6, 7, 8, or 9."
                        className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                        placeholder="9876543210"
                      />
                    </div>

                    <div>
                      <label htmlFor="worker-category" className="mb-2 block text-sm font-semibold text-slate-700">
                        Service category
                      </label>
                      <select
                        id="worker-category"
                        name="workerCategory"
                        required
                        defaultValue=""
                        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                      >
                        <option value="" disabled>Select a service</option>
                        {services.map((service) => (
                          <option key={service.name} value={service.name}>{service.name}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="mt-6 w-full rounded-xl bg-blue-700 px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 sm:w-auto"
                  >
                    Add to My Trusted Workers
                  </button>
                </form>
              </section>

              <section aria-labelledby="saved-workers-heading">
                <div className="flex items-end justify-between gap-4 border-b border-slate-200 pb-4">
                  <div>
                    <p className="text-sm font-bold uppercase tracking-wider text-blue-700">Saved contacts</p>
                    <h2 id="saved-workers-heading" className="mt-2 text-2xl font-extrabold text-slate-900">
                      Your list
                    </h2>
                  </div>
                  <span className="text-sm text-slate-500">{trustedWorkers.length} {trustedWorkers.length === 1 ? 'worker' : 'workers'}</span>
                </div>

                {trustedWorkers.length === 0 ? (
                  <div className="mt-5 rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-10 text-center">
                    <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 text-2xl" aria-hidden="true">☎</span>
                    <h3 className="mt-4 font-bold text-slate-900">Your list is ready</h3>
                    <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-600">
                      Add a professional you already trust, and their contact details will appear here for your personal use.
                    </p>
                  </div>
                ) : (
                  <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                    {trustedWorkers.map((worker) => (
                      <li key={worker.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <h3 className="break-words text-lg font-bold text-slate-900">{worker.name}</h3>
                            <p className="mt-1 text-sm font-medium text-blue-700">{worker.category}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              if (window.confirm(`Remove ${worker.name} from your trusted workers?`)) {
                                setTrustedWorkers((currentWorkers) => currentWorkers.filter((item) => item.id !== worker.id))
                              }
                            }}
                            className="shrink-0 rounded-lg px-2 py-1 text-sm font-semibold text-slate-500 transition hover:bg-red-50 hover:text-red-700"
                            aria-label={`Remove ${worker.name}`}
                          >
                            Remove
                          </button>
                        </div>
                        <p className="mt-3 text-sm text-slate-600">+91 {worker.phone}</p>
                        <a
                          href={`tel:+91${worker.phone}`}
                          className="mt-4 inline-flex min-h-11 items-center justify-center rounded-xl bg-blue-50 px-4 py-2 font-semibold text-blue-800 transition hover:bg-blue-100"
                        >
                          Call {worker.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            </div>
          </section>
        </main>
      ) : (
        <main>
        {/* Hero */}
        <section className="relative overflow-hidden bg-blue-50">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 md:grid-cols-2 md:py-28 lg:px-8">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-sm font-medium text-blue-700">
                <span className="h-2 w-2 rounded-full bg-green-500"></span>
                Your neighbourhood, your trusted help
              </span>

              <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
                Local help.
                <br />
                <span className="text-blue-700">Real trust.</span>
                <br />
                Right when you need it.
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
                Find reliable plumbers, electricians, carpenters and more.
                Connect with workers you already know or discover help nearby.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#services"
                  className="rounded-xl bg-blue-700 px-7 py-4 text-center font-semibold text-white shadow-lg shadow-blue-700/20 transition hover:bg-blue-800"
                >
                  Find a worker <span aria-hidden="true">→</span>
                </a>
                <a
                  href="#workers"
                  className="rounded-xl border border-slate-200 bg-white px-7 py-4 text-center font-semibold text-slate-800 transition hover:bg-slate-50"
                >
                  Join as a worker
                </a>
              </div>

              <button
                type="button"
                onClick={() => setShowTrustedWorkers(true)}
                className="mt-4 inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-white px-5 py-3 font-semibold text-blue-800 transition hover:border-blue-300 hover:bg-blue-50"
              >
                My Trusted Workers <span aria-hidden="true">→</span>
              </button>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-500">
                <span>✓ Your trusted workers</span>
                <span>✓ Transparent quotes</span>
                <span>✓ You make the choice</span>
              </div>
            </div>

            {/* Visual card */}
            <div className="relative mx-auto w-full max-w-lg">
              <div className="absolute -right-5 -top-5 h-32 w-32 rounded-full bg-orange-200/60 blur-2xl"></div>
              <div className="absolute -bottom-5 -left-5 h-32 w-32 rounded-full bg-blue-300/50 blur-2xl"></div>

              <div className="relative rounded-3xl border border-white bg-white p-6 shadow-2xl shadow-blue-900/10 sm:p-8">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-500">Your neighbourhood</p>
                    <h3 className="mt-1 text-xl font-bold">How can we help?</h3>
                  </div>
                  <span className="rounded-2xl bg-blue-50 p-3 text-2xl">🏠</span>
                </div>

                <div className="mt-6 space-y-3">
                  <div className="flex items-center gap-4 rounded-2xl border border-blue-100 bg-blue-50/70 p-4">
                    <span className="rounded-xl bg-white p-3 text-2xl">🔧</span>
                    <div className="flex-1">
                      <p className="font-semibold">Your trusted plumber</p>
                      <p className="mt-1 text-sm text-slate-500">Request help from someone you know</p>
                    </div>
                    <span className="text-blue-700">→</span>
                  </div>

                  <div className="flex items-center gap-4 rounded-2xl border border-slate-100 p-4">
                    <span className="rounded-xl bg-slate-50 p-3 text-2xl">⚡</span>
                    <div className="flex-1">
                      <p className="font-semibold">Nearby electrician</p>
                      <p className="mt-1 text-sm text-slate-500">Explore available local workers</p>
                    </div>
                    <span className="text-slate-400">→</span>
                  </div>

                  <div className="flex items-center gap-4 rounded-2xl border border-slate-100 p-4">
                    <span className="rounded-xl bg-slate-50 p-3 text-2xl">🪚</span>
                    <div className="flex-1">
                      <p className="font-semibold">Carpenter</p>
                      <p className="mt-1 text-sm text-slate-500">Get help with furniture and fittings</p>
                    </div>
                    <span className="text-slate-400">→</span>
                  </div>
                </div>

                <div className="mt-5 rounded-xl bg-green-50 px-4 py-3 text-sm text-green-800">
                  <span className="font-semibold">Your choice matters.</span> Compare responses and decide who to contact.
                </div>
              </div>
            </div>
          </div>
        </section>

        {selectedService && (
          <section className="mx-auto max-w-7xl px-5 pt-12 lg:px-8" aria-labelledby="request-heading">
            <form
              className="rounded-2xl border border-slate-100 bg-white p-6 shadow-lg shadow-blue-900/5 sm:p-8"
              onSubmit={(event) => {
                event.preventDefault()
                setRequestMessage('Thanks! Worker matching will be implemented later.')
              }}
            >
              <div className="max-w-2xl">
                <p className="text-sm font-bold uppercase tracking-wider text-blue-700">Service request</p>
                <h2 id="request-heading" className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                  You need a {selectedService.toLowerCase()}
                </h2>
              </div>

              <div className="mt-7 grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="problem-description" className="mb-2 block text-sm font-semibold text-slate-700">
                    Describe the problem
                  </label>
                  <textarea
                    id="problem-description"
                    name="description"
                    required
                    rows="4"
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                    placeholder="Tell us what needs attention"
                  />
                </div>

                <div>
                  <label htmlFor="request-budget" className="mb-2 block text-sm font-semibold text-slate-700">
                    Budget (INR)
                  </label>
                  <div className="flex overflow-hidden rounded-xl border border-slate-300 focus-within:border-blue-600 focus-within:ring-2 focus-within:ring-blue-100">
                    <span className="flex items-center border-r border-slate-200 bg-slate-50 px-4 text-slate-500" aria-hidden="true">₹</span>
                    <input
                      id="request-budget"
                      name="budget"
                      type="number"
                      min="0"
                      step="1"
                      required
                      className="min-w-0 flex-1 px-4 py-3 text-slate-900 outline-none"
                      placeholder="e.g. 1500"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="request-location" className="mb-2 block text-sm font-semibold text-slate-700">
                    Location or area
                  </label>
                  <input
                    id="request-location"
                    name="location"
                    type="text"
                    required
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                    placeholder="Area, city"
                  />
                </div>

                <div>
                  <label htmlFor="preferred-date-time" className="mb-2 block text-sm font-semibold text-slate-700">
                    Preferred date and time
                  </label>
                  <input
                    id="preferred-date-time"
                    name="preferredDateTime"
                    type="datetime-local"
                    required
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                  />
                </div>
              </div>

              <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:items-center">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedService(null)
                    setRequestMessage('')
                  }}
                  className="rounded-xl border border-slate-300 px-5 py-3 font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                  Back to Services
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-blue-700 px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2"
                >
                  Find Workers
                </button>
                {requestMessage && (
                  <p className="text-sm font-medium text-blue-800 sm:ml-2" role="status">
                    {requestMessage}
                  </p>
                )}
              </div>
            </form>
          </section>
        )}

        {/* Services */}
        <section id="services" className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-wider text-blue-700">
                What do you need?
              </p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
                Help for everyday problems.
              </h2>
              <p className="mt-3 text-slate-500">
                Find local professionals for the things that matter at home.
              </p>
            </div>
            <a href="#services" className="font-semibold text-blue-700 hover:text-blue-800">
              Explore services →
            </a>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
            {services.map((service) => {
              const isSelected = selectedService === service.name

              return (
                <button
                  key={service.name}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelectedService(service.name)}
                  className={`group rounded-2xl border p-5 text-left transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-900/5 sm:p-6 ${
                    isSelected
                      ? 'border-blue-700 bg-blue-50 shadow-lg shadow-blue-900/5'
                      : 'border-slate-200 bg-white'
                  }`}
                >
                  <span
                    className={`inline-flex rounded-2xl p-4 text-3xl transition ${
                      isSelected ? 'bg-blue-100' : 'bg-blue-50 group-hover:bg-blue-100'
                    }`}
                  >
                    {service.icon}
                  </span>
                  <h3 className="mt-5 font-bold">{service.name}</h3>
                  <p className="mt-2 text-sm text-slate-500">{service.description}</p>
                  {isSelected && (
                    <span className="mt-4 inline-flex rounded-full bg-blue-700 px-2.5 py-1 text-xs font-semibold text-white">
                      Selected
                    </span>
                  )}
                </button>
              )
            })}
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" className="bg-slate-50">
          <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-bold uppercase tracking-wider text-blue-700">
                Simple by design
              </p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
                Help is just a few steps away.
              </h2>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {[
                {
                  number: '01',
                  title: 'Tell us what you need',
                  description: 'Choose a service, describe the issue and share your budget and location.',
                },
                {
                  number: '02',
                  title: 'Explore your options',
                  description: 'Reach your trusted worker first, or compare responses from other nearby professionals.',
                },
                {
                  number: '03',
                  title: 'You decide',
                  description: 'Review the quotes, contact the worker you choose and get the job done.',
                },
              ].map((step) => (
                <div key={step.number} className="rounded-2xl bg-white p-7 shadow-sm">
                  <span className="text-sm font-extrabold tracking-wider text-blue-700">
                    {step.number}
                  </span>
                  <h3 className="mt-4 text-xl font-bold">{step.title}</h3>
                  <p className="mt-3 leading-7 text-slate-500">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Worker CTA */}
        <section id="workers" className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
          <div className="overflow-hidden rounded-3xl bg-blue-700 px-7 py-12 text-white sm:px-12 sm:py-16">
            <div className="grid items-center gap-8 md:grid-cols-2">
              <div>
                <p className="text-sm font-bold uppercase tracking-wider text-blue-200">
                  For local professionals
                </p>
                <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
                  Your skills deserve more opportunities.
                </h2>
                <p className="mt-4 max-w-xl leading-7 text-blue-100">
                  Connect with customers in your area, build your reputation and grow through genuine local work opportunities.
                </p>
                <button className="mt-7 rounded-xl bg-white px-6 py-3.5 font-semibold text-blue-700 transition hover:bg-blue-50">
                  Register as a worker →
                </button>
              </div>

              <div className="hidden justify-center md:flex">
                <div className="rounded-3xl border border-white/20 bg-white/10 p-8 text-center">
                  <div className="text-6xl">🧰</div>
                  <p className="mt-4 text-lg font-bold">Your work. Your reputation.</p>
                  <p className="mt-2 text-sm text-blue-100">Built one customer at a time.</p>
                </div>
              </div>
            </div>
          </div>
        </section>
        </main>
      )}

      {/* Footer */}
      <footer className="border-t border-slate-100">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-8 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <p className="font-bold text-slate-800">Upkeeps<span className="text-orange-500">.</span></p>
          <p>Making reliable local help accessible to everyone.</p>
          <p>© {new Date().getFullYear()} Upkeeps. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}

export default App