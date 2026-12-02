/**
 * Copy for mutasem.tech.
 *
 * Facts come from this repository (including the CV in public/), the
 * linked GitHub repositories, and the BlackArch packaging repos.
 * Anything still unknown is a TODO below. Do not invent a fill-in.
 *
 * TODOs for Mutasem — exact spots:
 * 1. microsoft-hackathon — elsewhere[], first item. CV says first place only.
 * 2. volunteer-org — elsewhere[], third item. CV names no organization.
 * 3. crown-prince-caption — photos[0]. File name says "work"; CV lists no role.
 * 4. zain-caption — photos[1]. No event name in the repo.
 * 5. reva-live-url — projects "Reva Chalets" links. GitHub homepage is empty.
 * 6. awesome-go — removed from the page. Code search of avelino/awesome-go
 *    found no procscope entry. Add a link only if you have the listing.
 * 7. debian-parrot — removed as affiliations. procscope has in-repo Debian
 *    packaging files. docs/packaging.md treats Parrot and Kali as later
 *    outreach, not as distros that already ship it.
 * 8. cv-file — public/Mutasem_Kharma_CV.docx. The file still uses older,
 *    stronger wording (Awesome Go, a fraud-detection platform, offensive
 *    tooling). This page is the newer wording. Update the file to match.
 * 9. fraud-platform — the CV profile mentions an AI fraud-detection platform
 *    that is not in this repo or the project list. Name it or drop it.
 * 10. linkedin-url — profiles.linkedin. identity.json used to also carry
 *     https://www.linkedin.com/in/mutasem-kharma/ . This page keeps the
 *     longer URL the site already published.
 * 11. phone — the CV lists +962 79 230 7369. It is not on this page.
 *     Add it to the contact list if you want it public.
 * 12. profile-urls — Instagram, TikTok, Mostaql, and Khamsat are linked from
 *     the names you use. Confirm each URL opens your profile. X
 *     @Mutasem_tech resolved to your name. twitter.com/mutasem_mk4 did not,
 *     and that link was removed.
 * 13. gspy-email — the gspy BlackArch PKGBUILD lists mutasem@gspy.dev.
 *     This page publishes kharma.mutasem@gmail.com only.
 */

export const profiles = {
  email: 'kharma.mutasem@gmail.com',
  github: 'https://github.com/Mutasem-mk4',
  // TODO(mutasem): linkedin-url — confirm this is the profile you want public.
  linkedin: 'https://www.linkedin.com/in/mutasem-kharma-668499289/',
  x: 'https://x.com/Mutasem_tech',
  // TODO(mutasem): profile-urls — confirm Instagram, TikTok, Mostaql, Khamsat.
  instagram: 'https://www.instagram.com/mutasem.tech/',
  youtube: 'https://www.youtube.com/@Mutasem-tech',
  tiktok: 'https://www.tiktok.com/@mutasem.tech',
  mostaql: 'https://mostaql.com/u/mutasem_kharma',
  khamsat: 'https://khamsat.com/user/mutasem_kharma',
  // TODO(mutasem): cv-file — rewrite the docx so it matches this page.
  cv: '/Mutasem_Kharma_CV.docx',
} as const

export const projects = [
  {
    id: 'cne-family',
    title: 'CNE Family',
    description:
      'A site for computer and network engineering students at Al-Balqa Applied University. It has a home page, an about page, courses, a tracker, and a page for asking to join. Written with JavaScript and Vite.',
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/Mutasem-mk4/cne-family-official',
      },
      { label: 'Live site', href: 'https://cne-family-official.vercel.app' },
    ],
  },
  {
    id: 'reva-chalets',
    title: 'Reva Chalets',
    description:
      'A booking site for chalets in Jordan, with English and Arabic pages. Next.js and Tailwind for the interface, Prisma and PostgreSQL for the data. The repository also uses Framer Motion, GSAP, and the Gemini API.',
    // TODO(mutasem): reva-live-url — add a live link if the site is deployed.
    links: [
      { label: 'GitHub', href: 'https://github.com/Mutasem-mk4/reva-chalets4' },
    ],
  },
  {
    id: 'procscope',
    title: 'procscope',
    description:
      'strace is a blunt way to see what one Linux process is doing. procscope follows a command you start, or a process that is already running, and records process, file, network, and privilege events with eBPF. It can write those events out as a report. BlackArch packages it. The repository says the trace has overhead and can miss events, and it includes files for building a Debian package. Written in Go and C.',
    links: [
      { label: 'GitHub', href: 'https://github.com/Mutasem-mk4/procscope' },
      {
        label: 'Try it in the browser',
        href: 'https://killercoda.com/mutasem04/scenario/procscope-scenario',
      },
      {
        label: 'BlackArch package',
        href: 'https://github.com/BlackArch/blackarch/blob/master/packages/procscope/PKGBUILD',
      },
    ],
  },
  {
    id: 'gspy',
    title: 'gspy',
    description:
      'On a Go program, strace shows a thread, not the goroutine that made the call. gspy attaches to a running Go process and matches syscall events to goroutine ids, in a terminal view or as JSON lines. BlackArch packages it. The README says the trace has overhead. Written in Go, using eBPF.',
    links: [
      { label: 'GitHub', href: 'https://github.com/Mutasem-mk4/gspy' },
      {
        label: 'BlackArch package',
        href: 'https://github.com/BlackArch/blackarch/blob/master/packages/gspy/PKGBUILD',
      },
    ],
  },
  {
    id: 'vex',
    title: 'Vex',
    description:
      'Vex checks one kind of API bug: whether one user\u2019s token can act on another user\u2019s object. You give it an OpenAPI file and two accounts. It calls an endpoint with the first user\u2019s token and the second user\u2019s id, and keeps the calls that succeed. Written in Go, with a Docker build in the repository.',
    links: [{ label: 'GitHub', href: 'https://github.com/Mutasem-mk4/Vex' }],
  },
  {
    id: 'aegis',
    title: 'Aegis',
    description:
      'A FastAPI proxy meant to sit in front of an LLM provider. The repository describes it masking emails and card numbers, classifying the prompt, and forwarding a cleaned request. The local setup is Docker Compose with PostgreSQL and Redis. Written in Python.',
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/Mutasem-mk4/aegis-llm-firewall',
      },
    ],
  },
  {
    id: 'kharma-sentinel',
    title: 'Kharma Sentinel',
    description:
      'A look at connections on the machine it runs on. It resolves addresses with MaxMind, checks file hashes with VirusTotal, and stores events in SQLite. There is a Flask page and a terminal view. The README also describes a mode that stops processes it marks. Written in Python.',
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/Mutasem-mk4/kharma-network-radar',
      },
      {
        label: 'Project page',
        href: 'https://mutasem-mk4.github.io/kharma-network-radar/',
      },
    ],
  },
  {
    id: 'aura',
    title: 'Aura',
    description:
      'A Python project for scripted testing of websites. The repository includes a command-line entry, Docker files, and report output. Its README describes the project as an automated bug-bounty runner.',
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/Mutasem-mk4/aura-framework',
      },
    ],
  },
] as const

export const study = [
  {
    when: 'Expected 2027',
    title: 'BSc, Computer Engineering',
    detail:
      'Al-Balqa Applied University, fourth year. The senior project is in the design phase: autonomous multi-agent systems.',
  },
  {
    when: 'August 2026',
    title: '42 Amman, Piscine',
    detail:
      'The intensive programming month: C, memory, and algorithms, reviewed by other students.',
  },
] as const

export const elsewhere = [
  {
    // TODO(mutasem): microsoft-hackathon — add the year and what you built.
    title: 'Microsoft Hackathon',
    detail: 'First place.',
  },
  {
    title: 'Thinking Oasis, Little Innovators Lab',
    detail:
      '2025. Mentored younger students in workshops on thinking a problem through and building a project.',
  },
  {
    // TODO(mutasem): volunteer-org — name the team if you want it on the page.
    title: 'Volunteer',
    detail:
      'Documentation for a project team, and Python sessions I designed and taught.',
  },
] as const

export const photos = [
  {
    src: '/moatasem-khorma-work-crown-prince-foundation.jpg',
    width: 1024,
    height: 682,
    alt: 'Mutasem Kharma sitting at a laptop in a room with Crown Prince Foundation signage on the wall.',
    // TODO(mutasem): crown-prince-caption — say what you were doing there.
    caption: 'At a laptop in a Crown Prince Foundation room in Amman.',
  },
  {
    src: '/moatasem-khorma-zinc-zain-event.jpg',
    width: 1024,
    height: 682,
    alt: 'Mutasem Kharma standing next to another person, both holding cups, in front of a Zain Esports sign.',
    // TODO(mutasem): zain-caption — add the event name if you want it. The other person is not named.
    caption: 'At a Zain Esports gathering.',
  },
] as const
