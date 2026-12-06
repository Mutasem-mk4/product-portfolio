import type { CSSProperties } from 'react'
import Image from 'next/image'
import { SectionHeader } from '@/components/section-header'
import { elsewhere, photos, study } from '@/data/site'

// The groups and items follow the resume's Technical Skills section.
const skills = [
  { group: 'Languages', items: ['Python', 'Go', 'C', 'Bash', 'SQL'] },
  {
    group: 'AI & automation',
    items: [
      'Multi-agent systems',
      'LangGraph',
      'LLM orchestration',
      'Event-driven pipelines',
    ],
  },
  {
    group: 'APIs & integration',
    items: ['REST APIs', 'JSON', 'Webhooks', 'Server-Sent Events'],
  },
  {
    group: 'Systems & DevOps',
    items: [
      'Linux administration',
      'eBPF',
      'Monitoring and logging',
      'Automated testing',
      'Git',
      'CI/CD',
    ],
  },
  {
    group: 'Security & networking',
    items: [
      'Security fundamentals',
      'Threat mitigation',
      'TCP/IP',
      'Routing and switching',
    ],
  },
]

export function About() {
  const ieee = elsewhere.find((item) => item.title === 'IEEE')

  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container-page">
        <div className="grid items-start gap-12 md:grid-cols-[minmax(0,1fr)_280px] md:gap-16">
          <div>
            <SectionHeader
              id="about-title"
              index="03"
              label="About"
              title="About me"
            />
            <div
              className="mt-8 max-w-2xl space-y-5 text-lg leading-8 text-foreground/85"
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
              <p>
                I completed Security+ training and I am training for CCNA. I
                care most about systems that are secure and reliable.
              </p>
            </div>
          </div>

          <figure className="portrait-frame md:mt-4" data-reveal>
            <Image
              src="/moatasem-khorma.jpg"
              alt="Mutasem Kharma smiling, in a black jacket and white shirt, in front of a light stone wall."
              width={602}
              height={536}
              sizes="(min-width: 768px) 280px, 80vw"
              className="h-auto w-full rounded-2xl"
            />
          </figure>
        </div>

        <div className="mt-16 grid gap-5 md:grid-cols-3">
          <div className="surface p-6" data-reveal>
            <h3 className="card-label">Study & training</h3>
            <ol className="mt-5 space-y-6">
              {study.map((item) => (
                <li key={item.title} className="timeline-item">
                  <p className="font-mono text-xs text-muted-foreground">
                    {item.when}
                  </p>
                  <p className="mt-1 font-medium">{item.title}</p>
                  <p className="mt-1 text-sm leading-6 text-muted-foreground">
                    {item.detail}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          <div
            className="surface p-6 md:col-span-2"
            style={{ '--reveal-delay': '80ms' } as CSSProperties}
            data-reveal
          >
            <h3 className="card-label">Skills</h3>
            <dl className="mt-5 grid gap-5 sm:grid-cols-2">
              {skills.map((row) => (
                <div key={row.group}>
                  <dt className="text-sm text-muted-foreground">{row.group}</dt>
                  <dd className="mt-2 flex flex-wrap gap-1.5">
                    {row.items.map((item) => (
                      <span key={item} className="chip">
                        {item}
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
            {ieee ? (
              <div className="mt-6 border-t border-border/70 pt-5">
                <p className="text-sm text-muted-foreground">Community</p>
                <p className="mt-1">
                  <span className="font-medium">{ieee.title}</span>
                  <span className="text-muted-foreground">
                    {' '}
                    · {ieee.detail}
                  </span>
                </p>
              </div>
            ) : null}
          </div>
        </div>

        <div id="photos" className="mt-20">
          <h3 className="subsection-title" data-reveal>
            Photos
          </h3>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {photos.map((photo, index) => (
              <figure
                key={photo.src}
                className="surface overflow-hidden"
                style={{ '--reveal-delay': `${index * 80}ms` } as CSSProperties}
                data-reveal
              >
                <div className="overflow-hidden">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    sizes="(min-width: 768px) 40vw, 100vw"
                    className="aspect-[3/2] h-auto w-full object-cover"
                    data-parallax-img
                  />
                </div>
                <figcaption className="px-5 py-4 text-sm leading-6 text-muted-foreground">
                  {photo.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
