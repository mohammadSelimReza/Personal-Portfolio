import Link from "next/link";
import { HIRE_MAILTO, contact, offers, places } from "@/lib/city";
import { experiences, projects } from "@/lib/data";

export const metadata = {
  title: "Selim Reza: résumé and ways to work together",
  description: "Backend and AI engineer for small health-tech and AI teams: services, prices, experience and selected work.",
};

export default function Resume() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-14 text-[#e6e1d3] md:py-20">
      <Link href="/" className="mono text-[12px] text-[#9aa3b8] hover:text-[#f4c77b]">
        ← back to the city
      </Link>
      <h1 className="mt-8 text-4xl font-semibold text-[#efe9dc]">Selim Reza</h1>
      <p className="mt-2 text-[17px] text-[#b9bfcf]">Backend &amp; AI engineer · I build and run production backends, from the API down to the server · Dhaka, Bangladesh (remote)</p>
      <p className="mono mt-4 flex flex-wrap gap-x-5 gap-y-1 text-[13px]">
        <a href={HIRE_MAILTO} className="text-[#f4c77b] hover:underline">{contact.email}</a>
        <a href={contact.github} className="text-[#9ff0e4] hover:underline">GitHub ↗</a>
        <a href={contact.linkedin} className="text-[#9ff0e4] hover:underline">LinkedIn ↗</a>
      </p>

      <h2 id="work" className="mono mt-14 scroll-mt-8 text-[12px] uppercase tracking-[0.18em] text-[#f4c77b]">Ways to work with me</h2>
      <p className="mt-3 text-[15px] leading-relaxed text-[#c9cedb]">
        Contract work for small health-tech and AI teams, up to 20 hours a week, with overlap on US mornings and UK afternoons. Code stays in your repository, and access can be read-only wherever possible.
      </p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        {offers.map((o) => (
          <section key={o.name} className="rounded-xl border border-[#2c3556] bg-[#0e1326] p-5">
            <h3 className="text-lg font-semibold text-[#efe9dc]">{o.name}</h3>
            <p className="mono mt-1 text-[12px] text-[#f4c77b]">{o.price}</p>
            <p className="mt-2 text-[14px] leading-relaxed text-[#c9cedb]">{o.what}</p>
            <p className="mt-2 text-[13px] leading-relaxed text-[#9aa3b8]">You get: {o.deliverable}</p>
          </section>
        ))}
      </div>
      <p className="mt-5">
        <a href={HIRE_MAILTO} className="inline-block rounded-full bg-[#f4c77b] px-4 py-1.5 text-[14px] font-semibold text-[#080c19] hover:bg-[#ffd99a]">
          Email me about a project
        </a>
      </p>

      <h2 className="mono mt-14 text-[12px] uppercase tracking-[0.18em] text-[#f4c77b]">Experience</h2>
      <div className="mt-4 space-y-8">
        {experiences.map((e) => (
          <section key={e.company}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-xl font-semibold text-[#efe9dc]">{e.company}</h3>
              <span className="mono text-[12px] text-[#9aa3b8]">{e.period}</span>
            </div>
            <p className="text-[14px] text-[#9aa3b8]">{e.title}</p>
            <ul className="mt-2 space-y-1.5 text-[15px] leading-relaxed text-[#c9cedb]">
              {e.achievements.map((a) => (
                <li key={a}>· {a}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <h2 className="mono mt-14 text-[12px] uppercase tracking-[0.18em] text-[#f4c77b]">Selected work</h2>
      <div className="mt-4 space-y-6">
        {places.map((p) => (
          <section key={p.id}>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-lg font-semibold text-[#efe9dc]">{p.name}</h3>
              <span className="mono text-[12px] text-[#9aa3b8]">{p.period}</span>
            </div>
            <p className="mt-1 text-[15px] leading-relaxed text-[#c9cedb]">{p.teaser}</p>
            <p className="mono mt-1.5 text-[12px] text-[#9aa3b8]">{p.stack.join(" · ")}</p>
            {p.links && (
              <p className="mt-1.5 flex flex-wrap gap-x-4 text-[13px]">
                {p.links.map((l) => (
                  <a key={l.href} href={l.href} className="text-[#9ff0e4] hover:underline">{l.label} ↗</a>
                ))}
              </p>
            )}
          </section>
        ))}
      </div>

      <h2 className="mono mt-14 text-[12px] uppercase tracking-[0.18em] text-[#f4c77b]">More code on GitHub</h2>
      <ul className="mt-4 space-y-3">
        {projects.filter((p) => !p.liveUrl).map((p) => (
          <li key={p.github}>
            <a href={p.github} className="text-[16px] font-semibold text-[#efe9dc] hover:text-[#9ff0e4]">{p.title} ↗</a>
            <p className="text-[14px] text-[#b9bfcf]">{p.description}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
