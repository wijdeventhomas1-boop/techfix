export default function TechFixStudentWebsite() {
  const services = [
    { name: "Telefoon schoonmaken", price: "€10", desc: "Poorten, speaker en buitenkant professioneel schoonmaken." },
    { name: "Laptop sneller maken", price: "€20", desc: "Opschonen van bestanden, updates en basis-optimalisatie." },
    { name: "Software installeren", price: "€15", desc: "Installatie van programma's en basisinstellingen." },
    { name: "Scherm vervangen", price: "Vanaf €50", desc: "Prijs hangt af van het toestel en het onderdeel." },
  ];

  const steps = [
    "Stuur een bericht met je probleem",
    "Ik bekijk wat er nodig is",
    "Je krijgt een duidelijke prijs",
    "Ik repareer of verbeter je apparaat",
  ];

  const reviews = [
    {
      name: "Milan",
      text: "Mijn laptop was supertraag. Nu start hij veel sneller op.",
    },
    {
      name: "Sanne",
      text: "Snelle hulp en duidelijk uitgelegd wat er mis was met mijn telefoon.",
    },
    {
      name: "Daan",
      text: "Fijne service voor een betaalbare prijs.",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div>
            <h1 className="text-xl font-bold tracking-tight">TechFix Student</h1>
            <p className="text-sm text-slate-600">Snelle hulp voor telefoon en laptop</p>
          </div>
          <nav className="hidden gap-6 text-sm md:flex">
            <a href="#diensten" className="hover:text-slate-600">Diensten</a>
            <a href="#werkwijze" className="hover:text-slate-600">Werkwijze</a>
            <a href="#reviews" className="hover:text-slate-600">Reviews</a>
            <a href="#contact" className="hover:text-slate-600">Contact</a>
          </nav>
        </div>
      </header>

      <section className="mx-auto grid max-w-6xl gap-10 px-6 py-20 md:grid-cols-2 md:items-center">
        <div>
          <div className="mb-4 inline-flex rounded-full border border-slate-200 bg-white px-3 py-1 text-sm text-slate-600 shadow-sm">
            Betaalbare techhulp in jouw buurt
          </div>
          <h2 className="max-w-xl text-4xl font-black tracking-tight md:text-6xl">
            Problemen met je telefoon of laptop?
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">
            TechFix Student helpt met kleine reparaties, schoonmaak en het sneller maken van apparaten.
            Duidelijke prijzen, snelle service en makkelijk contact.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#contact"
              className="rounded-2xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5"
            >
              Neem contact op
            </a>
            <a
              href="#diensten"
              className="rounded-2xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold shadow-sm transition hover:-translate-y-0.5"
            >
              Bekijk diensten
            </a>
          </div>
          <div className="mt-10 grid max-w-lg grid-cols-3 gap-4">
            <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
              <p className="text-2xl font-bold">Snel</p>
              <p className="mt-1 text-sm text-slate-600">Duidelijke hulp zonder gedoe</p>
            </div>
            <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
              <p className="text-2xl font-bold">Betaalbaar</p>
              <p className="mt-1 text-sm text-slate-600">Goede prijzen voor kleine klussen</p>
            </div>
            <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
              <p className="text-2xl font-bold">Duidelijk</p>
              <p className="mt-1 text-sm text-slate-600">Eerst prijs, dan pas starten</p>
            </div>
          </div>
        </div>

        <div className="rounded-[2rem] bg-white p-6 shadow-2xl ring-1 ring-slate-200">
          <div className="grid gap-4">
            <div className="rounded-2xl bg-slate-900 p-5 text-white">
              <p className="text-sm uppercase tracking-[0.2em] text-slate-300">Populaire service</p>
              <h3 className="mt-2 text-2xl font-bold">Laptop sneller maken</h3>
              <p className="mt-2 text-slate-300">Opschonen, updates en basis-optimalisatie voor dagelijks gebruik.</p>
              <p className="mt-4 text-3xl font-black">€20</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 p-5">
                <p className="text-sm text-slate-500">Telefoon schoonmaken</p>
                <p className="mt-2 text-2xl font-bold">€10</p>
              </div>
              <div className="rounded-2xl border border-slate-200 p-5">
                <p className="text-sm text-slate-500">Software installeren</p>
                <p className="mt-2 text-2xl font-bold">€15</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="diensten" className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Diensten</p>
          <h3 className="mt-2 text-3xl font-bold tracking-tight">Wat ik voor je kan doen</h3>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service) => (
            <div key={service.name} className="rounded-[1.5rem] bg-white p-6 shadow-sm ring-1 ring-slate-200">
              <p className="text-sm text-slate-500">Service</p>
              <h4 className="mt-2 text-xl font-bold">{service.name}</h4>
              <p className="mt-3 text-sm leading-6 text-slate-600">{service.desc}</p>
              <p className="mt-6 text-2xl font-black">{service.price}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="werkwijze" className="bg-white py-16 ring-1 ring-slate-200">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-8">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Werkwijze</p>
            <h3 className="mt-2 text-3xl font-bold tracking-tight">Zo werkt het</h3>
          </div>
          <div className="grid gap-6 md:grid-cols-4">
            {steps.map((step, index) => (
              <div key={step} className="rounded-[1.5rem] bg-slate-50 p-6 shadow-sm ring-1 ring-slate-200">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-900 text-sm font-bold text-white">
                  {index + 1}
                </div>
                <p className="mt-4 text-base font-medium leading-7">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="reviews" className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Reviews</p>
          <h3 className="mt-2 text-3xl font-bold tracking-tight">Wat klanten zeggen</h3>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {reviews.map((review) => (
            <div key={review.name} className="rounded-[1.5rem] bg-white p-6 shadow-sm ring-1 ring-slate-200">
              <p className="text-lg leading-7 text-slate-700">“{review.text}”</p>
              <p className="mt-5 font-semibold">— {review.name}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-6xl px-6 pb-20">
        <div className="grid gap-8 rounded-[2rem] bg-slate-900 p-8 text-white shadow-2xl md:grid-cols-2 md:p-10">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-300">Contact</p>
            <h3 className="mt-2 text-3xl font-bold tracking-tight">Stuur een bericht</h3>
            <p className="mt-4 max-w-md text-slate-300">
              Vul hier later je eigen telefoonnummer, Instagram, e-mail of WhatsApp in.
            </p>
          </div>
          <div className="rounded-[1.5rem] bg-white p-6 text-slate-900">
            <div className="grid gap-4">
              <input className="rounded-xl border border-slate-300 px-4 py-3 outline-none" placeholder="Je naam" />
              <input className="rounded-xl border border-slate-300 px-4 py-3 outline-none" placeholder="Je e-mail of telefoon" />
              <textarea className="min-h-[120px] rounded-xl border border-slate-300 px-4 py-3 outline-none" placeholder="Beschrijf je probleem" />
              <button className="rounded-2xl bg-slate-900 px-5 py-3 font-semibold text-white shadow-lg transition hover:-translate-y-0.5">
                Verstuur bericht
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
