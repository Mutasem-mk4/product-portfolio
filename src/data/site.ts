/**
 * Copy for mutasem.tech.
 *
 * Resume facts are from public/Mutasem_Kharma_Resume.pdf.
 * Older repository notes stay only where a public repo already
 * supported them. Do not invent a fill-in.
 *
 * Remaining TODOs:
 * - crown-prince-caption (photos[0]): the resume does not say what
 *   this photo is. The caption stays a description of the picture.
 * - zain-caption (photos[1]): the resume does not name the event.
 *   The other person is not named.
 * - gspy-email: the BlackArch PKGBUILD lists mutasem@gspy.dev.
 *   The resume does not. It is not published here.
 *
 * Phone number from the resume stays off this page.
 * Instagram, TikTok, Mostaql, and Khamsat are not linked; they were
 * not verified. Debian and Parrot are not on the resume and are not
 * mentioned. The old volunteer line is gone because the resume does
 * not name that organization.
 */

export const profiles = {
  email: 'kharma.mutasem@gmail.com',
  github: 'https://github.com/Mutasem-mk4',
  linkedin: 'https://www.linkedin.com/in/mutasem-kharma-668499289/',
  x: 'https://x.com/Mutasem_tech',
  youtube: 'https://www.youtube.com/@Mutasem-tech',
  cv: '/Mutasem_Kharma_Resume.pdf',
} as const

const awesomeGo = 'https://github.com/avelino/awesome-go#security'

export const projects = [
  {
    id: 'hisn-ot',
    title: 'HISN-OT',
    description:
      'September 2026. A Python and LangGraph prototype for API automation and a safety gate. It calls Nokia and CAMARA telecom sandbox APIs, and it writes logs and test reports so a run can be audited.',
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/Mutasem-mk4/hisn-ot-prototype',
      },
    ],
  },
  {
    id: 'sentinelaegis',
    title: 'SentinelAegis',
    description:
      'May 2026. An event-driven multi-agent platform for fraud detection. It moves data through REST and JSON, uses server-sent events, and flags anomalies in that pipeline.',
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/Mutasem-mk4/sentinelAegis',
      },
    ],
  },
  {
    id: 'procscope',
    title: 'procscope',
    description:
      'March to April 2026. strace is a blunt way to see what one Linux process is doing. procscope follows a command you start, or a process that is already running, and records process, file, network, and privilege events with eBPF. It can write those events out as a report. BlackArch packages it, and Awesome Go lists it. The repository says the trace has overhead and can miss events. Written in Go and C.',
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
      { label: 'Awesome Go', href: awesomeGo },
    ],
  },
  {
    id: 'gspy',
    title: 'gspy',
    description:
      'On a Go program, strace shows a thread, not the goroutine that made the call. gspy attaches to a running Go process and matches syscall events to goroutine ids, in a terminal view or as JSON lines. BlackArch packages it, and Awesome Go lists it. The README says the trace has overhead. Written in Go, using eBPF.',
    // TODO(mutasem): gspy-email — do not publish mutasem@gspy.dev unless you add it to the resume.
    links: [
      { label: 'GitHub', href: 'https://github.com/Mutasem-mk4/gspy' },
      {
        label: 'BlackArch package',
        href: 'https://github.com/BlackArch/blackarch/blob/master/packages/gspy/PKGBUILD',
      },
      { label: 'Awesome Go', href: awesomeGo },
    ],
  },
  {
    id: 'autosdn-mtd',
    title: 'AutoSDN-MTD Defense',
    description:
      'A research prototype of moving target defense for software-defined networks. One part spots suspicious activity in network telemetry and proposes a change: send the attacker to a decoy, change an IP address, or reroute a path. A deterministic compiler turns that into OpenFlow rules, and a verifier checks them before the controller applies them. It runs as a local simulation with a visual lab. Written in Python, with tests.',
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/Mutasem-mk4/AutoSDN-MTD-Defense',
      },
    ],
  },
  {
    id: 'mcpwn-red',
    title: 'mcpwn-red',
    description:
      'A pre-engagement check for MCPwn, an AI pentesting engine that runs over MCP. It submits test tool definitions, simulates hostile tool output, and probes the tools a deployment exposes, then reports each check as pass, fail, or unknown. The README says a passing check does not prove a deployment is safe. Written in Python on the official MCP SDK, with tests, CI, and Debian packaging.',
    links: [
      { label: 'GitHub', href: 'https://github.com/Mutasem-mk4/mcpwn-red' },
    ],
  },
  {
    id: 'bola',
    title: 'bola',
    description:
      'A command-line tool that looks for one API bug: one user reaching another user’s objects (BOLA, also called IDOR). You browse through its proxy or import a HAR file. It collects object ids, maps which account owns what, replays each request as the other accounts, and scores how likely each finding is. It also catches "200 with an error body" replies. Written in Go, with tests and CI.',
    links: [{ label: 'GitHub', href: 'https://github.com/Mutasem-mk4/bola' }],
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
] as const

/**
 * Card presentation only. Every sentence is the existing project
 * description with the date moved to `date`. No new claims.
 */
export const featuredCards = [
  {
    id: 'hisn-ot',
    date: 'September 2026',
    summary:
      'A Python and LangGraph prototype for API automation and a safety gate. It calls Nokia and CAMARA telecom sandbox APIs, and it writes logs and test reports so a run can be audited.',
    note: '',
    stack: ['Python', 'LangGraph'],
    figure: ['API call', 'LangGraph', 'safety gate', 'log · test report'],
    layout: 'flow',
  },
  {
    id: 'sentinelaegis',
    date: 'May 2026',
    summary:
      'An event-driven multi-agent platform for fraud detection. It moves data through REST and JSON, uses server-sent events, and flags anomalies in that pipeline.',
    note: '',
    stack: ['REST', 'JSON', 'SSE'],
    figure: ['event', 'agents', 'REST · JSON · SSE', 'anomaly flag'],
    layout: 'flow',
  },
  {
    id: 'procscope',
    date: 'March to April 2026',
    summary:
      'Follows a command you start, or a process that is already running, and records process, file, network, and privilege events with eBPF. It can write those events out as a report.',
    note: 'The repository says the trace has overhead and can miss events.',
    stack: ['Go', 'C', 'eBPF'],
    figure: ['process', 'file', 'network', 'privilege'],
    layout: 'grid',
  },
  {
    id: 'gspy',
    date: '',
    summary:
      'Attaches to a running Go process and matches syscall events to goroutine ids, in a terminal view or as JSON lines.',
    note: 'The README says the trace has overhead.',
    stack: ['Go', 'eBPF'],
    figure: ['syscall', 'goroutine id'],
    layout: 'flow',
  },
] as const

export const study = [
  {
    when: 'Expected 2027',
    title: 'BSc, Computer Engineering',
    detail: 'Al-Balqa Applied University, senior year.',
  },
  {
    when: 'Jul–Aug 2026',
    title: '42 Amman, Piscine',
    detail:
      'Intensive C bootcamp. Peer-to-peer algorithmic problem-solving and C, under time pressure.',
  },
  {
    when: 'In progress',
    title: 'CCNA training',
    detail: 'Cisco Certified Network Associate track.',
  },
  {
    when: 'Nov 2025 – Jan 2026',
    title: 'Security+ training',
    detail: 'Pioneers Academy. 30 hours, live online, completed.',
  },
] as const

export const elsewhere = [
  {
    title: 'Microsoft Hackathon',
    detail:
      'August 2026, first place. Built and pitched an end-to-end technical system.',
  },
  {
    title: 'GDG On Campus Challenge',
    detail: 'May 2026, third place. Built an autonomous multi-agent platform.',
  },
  {
    title: 'IEEE',
    detail: 'Public relations team member.',
  },
] as const

export const photos = [
  {
    src: '/moatasem-khorma-work-crown-prince-foundation.jpg',
    width: 1024,
    height: 682,
    alt: 'Mutasem Kharma sitting at a laptop in a room with Crown Prince Foundation signage on the wall.',
    // TODO(mutasem): crown-prince-caption — resume does not describe this photo.
    caption: 'In a room with Crown Prince Foundation signage.',
  },
  {
    src: '/moatasem-khorma-zinc-zain-event.jpg',
    width: 1024,
    height: 682,
    alt: 'Mutasem Kharma standing next to another person, both holding cups, in front of a Zain Esports sign.',
    // TODO(mutasem): zain-caption — resume does not name this event. The other person is not named.
    caption: 'In front of a Zain Esports sign.',
  },
] as const
