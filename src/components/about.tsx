import Image from 'next/image'
import { elsewhere, study } from '@/data/site'

export function About() {
  const ieee = elsewhere.find((item) => item.title === 'IEEE')

  return (
    <section id="about" className="scroll-mt-16 border-t border-border">
      <div className="mx-auto max-w-5xl px-5 py-16 sm:px-6 md:py-24">
        <div className="grid items-start gap-10 md:grid-cols-[minmax(0,1fr)_260px] md:gap-16">
          <div>
            <p className="section-kicker" data-reveal>
              03 · About
            </p>
            <h2 className="section-title" data-reveal>
              About
            </h2>
            <div
              className="mt-6 max-w-2xl space-y-4 text-base leading-7 text-muted-foreground"
              data-reveal
            >
              <p>
                I am a senior computer engineering student in Amman. I build
                autonomous AI agents and Python workflows, and I turn
                operational steps into event-driven pipelines with LangGraph,
                REST APIs, and structured data.
              </p>
              <p>
                The open-source work is Linux tooling in Go. procscope and gspy
                are packaged in BlackArch and listed in Awesome Go.
              </p>
            </div>
          </div>

          <figure className="portrait-frame md:mt-10" data-reveal>
            <Image
              src="/moatasem-khorma.jpg"
              alt="Mutasem Kharma smiling, in a black jacket and white shirt, in front of a light stone wall."
              width={602}
              height={536}
              sizes="(min-width: 768px) 260px, 70vw"
              className="h-auto w-full rounded-md"
            />
          </figure>
        </div>

        <div className="mt-12 grid gap-12 md:grid-cols-2" data-reveal>
          <div>
            <h3 className="text-lg font-medium">Study</h3>
            <div className="mt-4 divide-y divide-border border-y border-border">
              {study.map((item) => (
                <div key={item.title} className="py-4">
                  <p className="text-sm text-muted-foreground">{item.when}</p>
                  <p className="mt-1 font-medium">{item.title}</p>
                  <p className="mt-1 text-base leading-7 text-muted-foreground">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-lg font-medium">Skills</h3>
            <p className="mt-4 text-base leading-7 text-muted-foreground">
              Python, Go, C, Bash, and SQL. LangGraph, multi-agent workflows,
              and LLM orchestration. REST APIs and webhooks. Linux, Git, GitHub,
              and CI/CD.
            </p>
            {ieee ? (
              <div className="mt-8">
                <h3 className="text-lg font-medium">{ieee.title}</h3>
                <p className="mt-2 text-base leading-7 text-muted-foreground">
                  {ieee.detail}
                </p>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  )
}
