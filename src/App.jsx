// ============================================================
// Simple Internal Skill Profile
// ============================================================

const profile = {
  name: 'Aditya Chaudhari',
  initials: 'AC',
  personalEmail: 'AdityaChaudhari9022@gmail.com',
  companyEmail: 'Adityac@gofynd.com',
  phone: '+91 9022249388',
  location: 'Pune / Mumbai, India',
}

const snapshot = [
  { label: 'Current Role', value: 'SDE Intern at FYND' },
  { label: 'Education', value: 'B.Tech CSE, 2021-2025' },
  { label: 'Focus Area', value: 'Full-stack AI systems' },
]

const strengths = [
  'AI chatbots and workflow automation',
  'RAG and multi-agent AI systems',
  'AI-Driven Productivity & Delivery',
  'Full-stack web development',
  'Debugging, testing, and reliability',
  'Agile team collaboration and support',
]

const skills = [
  'React.js',
  'Next.js',
  'Node.js',
  'Python',
  'JavaScript',
  'Tailwind CSS',
  'MongoDB',
  'PostgreSQL',
  'Prisma',
  'Docker',
  'Serverless',
  'LangChain',
  'LangGraph',
  'MCP',
  'RAG',
  'Ollama',
  'Kaily',
  'Boltic',
]

const experience = [
  {
    company: 'FYND',
    role: 'SDE Intern',
    period: 'Jan 2026 - Present',
    points: [
      'Fixed and improved Boltic Chatbot, Glamora Agent, and Kaily Chatbot workflows.',
      'Deployed Ollama model on serverless infrastructure.',
      'Built a RAG-based vector search extension with local model support and OpenRouter API switching for OpenAI and embedding models.',
      'Built Metro Wholesale and Reliance Digital internal FAQ chatbots using Kaily, Boltic, and SDK-based custom UI.',
      'Currently working on JioMart JIIA custom UI.',
    ],
  },
]

function Header() {
  return (
    <header className="border-b border-zinc-200 bg-white">
      <div className="section-shell flex h-16 items-center">
        <a href="#top" className="focus-ring flex items-center gap-3 rounded-lg">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-950 text-sm font-semibold text-white">
            {profile.initials}
          </span>
          <span className="text-sm font-semibold text-zinc-950">{profile.name}</span>
        </a>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section id="top" className="bg-zinc-50 py-16 sm:py-20">
      <div className="section-shell">
        <div className="max-w-3xl">
          <h1 className="mt-4 text-4xl font-semibold leading-tight text-zinc-950 sm:text-5xl">
            {profile.name}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-zinc-600 sm:text-lg">
            Full-stack developer and AI/ML engineer with experience building scalable web apps,
            AI-powered pipelines, RAG workflows, and automation systems.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={`mailto:${profile.companyEmail}`} className="btn btn-primary justify-center">
              Contact
            </a>
            <a href="#skills" className="btn btn-secondary justify-center">
              View Skills
            </a>
          </div>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {snapshot.map((item) => (
            <div key={item.label} className="surface-card">
              <p className="text-sm font-medium text-zinc-500">{item.label}</p>
              <p className="mt-2 text-base font-semibold text-zinc-950">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Strengths() {
  return (
    <section className="section-padding bg-white">
      <div className="section-shell">
        <div className="mb-8 max-w-2xl">
          <p className="section-eyebrow">Core Strengths</p>
          <h2 className="mt-3 text-3xl font-semibold text-zinc-950">Where I can contribute</h2>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {strengths.map((strength) => (
            <div key={strength} className="rounded-lg border border-zinc-200 bg-white p-4 text-sm font-medium text-zinc-700">
              {strength}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section id="skills" className="section-padding border-y border-zinc-200 bg-zinc-50">
      <div className="section-shell">
        <div className="mb-8 max-w-2xl">
          <p className="section-eyebrow">Key Skills</p>
          <h2 className="mt-3 text-3xl font-semibold text-zinc-950">Technical skill set</h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <span key={skill} className="skill-pill">
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section className="section-padding bg-white">
      <div className="section-shell">
        <div className="mb-8 max-w-2xl">
          <p className="section-eyebrow">Experience</p>
          <h2 className="mt-3 text-3xl font-semibold text-zinc-950">Recent work</h2>
        </div>

        <div className="space-y-4">
          {experience.map((item) => (
            <article key={item.company} className="surface-card">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-zinc-950">{item.company}</h3>
                  <p className="mt-1 text-sm font-medium text-zinc-600">{item.role}</p>
                </div>
                <p className="text-sm font-semibold text-teal-700">{item.period}</p>
              </div>
              <ul className="mt-4 space-y-2">
                {item.points.map((point) => (
                  <li key={point} className="flex gap-3 text-sm leading-7 text-zinc-600">
                    <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-600" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section className="bg-zinc-950 py-12 text-white">
      <div className="section-shell">
        <p className="text-sm font-semibold text-teal-300">Contact</p>
        <h2 className="mt-3 text-3xl font-semibold">Contact details</h2>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <a href={`mailto:${profile.companyEmail}`} className="rounded-lg border border-white/10 bg-white/[0.04] p-4">
            <p className="text-sm font-semibold text-teal-300">Company Email</p>
            <p className="mt-2 break-words text-xs text-zinc-200 xl:text-sm">{profile.companyEmail}</p>
          </a>
          <a href={`mailto:${profile.personalEmail}`} className="rounded-lg border border-white/10 bg-white/[0.04] p-4">
            <p className="text-sm font-semibold text-teal-300">Personal Email</p>
            <p className="mt-2 break-words text-xs text-zinc-200 xl:text-sm">{profile.personalEmail}</p>
          </a>
          <a href="tel:+919022249388" className="rounded-lg border border-white/10 bg-white/[0.04] p-4">
            <p className="text-sm font-semibold text-teal-300">Phone</p>
            <p className="mt-2 text-xs text-zinc-200 xl:text-sm">{profile.phone}</p>
          </a>
          <div className="rounded-lg border border-white/10 bg-white/[0.04] p-4">
            <p className="text-sm font-semibold text-teal-300">Location</p>
            <p className="mt-2 text-xs text-zinc-200 xl:text-sm">{profile.location}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <div className="min-h-screen bg-white text-zinc-950">
      <Header />
      <main>
        <Hero />
        <Strengths />
        <Skills />
        <Experience />
        <Contact />
      </main>
    </div>
  )
}
