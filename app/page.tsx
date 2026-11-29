const projects = [
  { name: "Manbrella OS", status: "Internal platform", description: "An operations platform for a packaging business, bringing orders, inventory, and approvals into one place.", href: "https://os.packagingexpertsgroup.com", action: "Open internal platform" },
  { name: "Manbrella Packaging", status: "Public website", description: "The company website for Manbrella Packaging Experts, where customers can learn about its packaging services.", href: "https://manbrellapackaging.com", action: "Visit company website" },
  { name: "Manbrella Assistant", status: "Internal project", description: "An operations assistant for email and messaging workflows, with staff review before sending." },
  { name: "BetterManda", status: "Planned", description: "A local services directory for Mandaluyong residents, inspired by BetterGov.ph.", href: "https://github.com/bettergovph/bettergov", action: "Explore the inspiration" },
];

export default function Home() {
  return (
    <main className="mx-auto max-w-5xl px-6 sm:px-10">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 py-6">
        <span className="font-semibold">Victor Mana</span>
        <nav aria-label="Main navigation" className="flex gap-5">
          <a href="#work">Work</a>
          <a href="https://github.com/victor-mana">GitHub</a>
        </nav>
      </header>
      <section className="py-20 sm:py-28">
        <h1 className="max-w-3xl text-5xl font-semibold tracking-tight sm:text-7xl">AI prototypes for real workflows.</h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">I help founders turn one repetitive spreadsheet or email process into a working automation their team can try.</p>
        <a className="mt-8 inline-block rounded-md bg-lime-300 px-5 py-3 font-semibold text-slate-950" href="#work">See selected work</a>
      </section>
      <section id="work" aria-labelledby="work-title" className="border-t border-white/15 py-12">
        <h2 id="work-title" className="mb-8 text-3xl font-semibold tracking-tight">Selected work</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {projects.map((project) => (
            <article className="rounded-xl border border-white/15 bg-slate-900 p-6" key={project.name}>
              <p className="text-sm text-lime-300">{project.status}</p>
              <h3 className="mt-2 text-2xl font-semibold">{project.name}</h3>
              <p className="mt-3 leading-relaxed text-slate-300">{project.description}</p>
              {project.href && <a className="mt-4 inline-block underline underline-offset-4" href={project.href}>{project.action}</a>}
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
