import { elsewhere, study } from '@/data/site'

export function About() {
  return (
    <section id="about" className="scroll-mt-20 border-t border-border">
      <div className="mx-auto max-w-5xl px-6 py-20 md:py-28">
        <h2 className="text-3xl font-medium tracking-tight">About</h2>
        <div className="mt-8 max-w-2xl space-y-5 text-[1.0625rem] leading-7 text-muted-foreground">
          <p>
            I am a senior computer engineering student in Amman. I build
            autonomous AI agents and Python workflows, and I turn operational
            steps into event-driven pipelines with LangGraph, REST APIs, and
            structured data.
          </p>
          <p>
            The open-source work is Linux tooling in Go. procscope and gspy
            are packaged in BlackArch and listed in Awesome Go.
          </p>
        </div>

        <h3 className="mt-16 text-xl font-medium">Study</h3>
        <div className="mt-6 max-w-2xl divide-y divide-border border-y border-border">
          {study.map((item) => (
            <div
              key={item.title}
              className="grid gap-2 py-6 md:grid-cols-[9rem_minmax(0,1fr)] md:gap-8"
            >
              <p className="text-sm text-muted-foreground">{item.when}</p>
              <div>
                <p className="font-medium text-foreground">{item.title}</p>
                <p className="mt-2 text-[1.0625rem] leading-7 text-muted-foreground">
                  {item.detail}
                </p>
              </div>
            </div>
          ))}
        </div>

        <h3 className="mt-16 text-xl font-medium">Awards and activities</h3>
        <ul className="mt-6 max-w-2xl space-y-5">
          {elsewhere.map((item) => (
            <li key={item.title}>
              <p className="font-medium">{item.title}</p>
              <p className="mt-1 text-[1.0625rem] leading-7 text-muted-foreground">
                {item.detail}
              </p>
            </li>
          ))}
        </ul>

        <p className="mt-12 max-w-2xl text-[1.0625rem] leading-7 text-muted-foreground">
          Python, Go, C, Bash, and SQL. LangGraph, multi-agent workflows, and
          LLM orchestration. REST APIs and webhooks. Linux, Git, GitHub, and
          CI/CD.
        </p>
      </div>
    </section>
  )
}
