"use client"
import { motion } from "framer-motion"

type OrbitGroup = {
  title: string
  radius: number
  duration: number
  clockwise?: boolean
  skills: string[]
}

const orbitGroups: OrbitGroup[] = [
  {
    title: "Programming",
    radius: 90,
    duration: 18,
    clockwise: true,
    skills: ["Python", "JavaScript", "TypeScript", "React", "SQL"],
  },
  {
    title: "Frameworks",
    radius: 148,
    duration: 28,
    clockwise: false,
    skills: ["FastAPI", "Flask", "Django", "Next.js", "React", "Tailwind"],
  },
  {
    title: "AI / ML",
    radius: 206,
    duration: 38,
    clockwise: true,
    skills: ["Neural Nets", "NLP", "Computer Vision", "RL", "Deep Learning", "Gen AI"],
  },
  {
    title: "Data + Tools",
    radius: 264,
    duration: 48,
    clockwise: false,
    skills: ["PostgreSQL", "Power BI", "Tableau", "Docker", "GitHub", "Colab", "LaTeX", "draw.io"],
  },
]


export default function Skills() {
  return (
    <section className="mx-auto mt-8 flex min-h-screen w-full max-w-6xl flex-col items-center px-4 pb-10 pt-6">
      <h2 className="neon-title mb-2 text-3xl font-bold">Skills Cloud</h2>
      <p className="text-soft mb-8 text-center">Atom-style orbit map of what I use most.</p>

      <div className="obsidian-panel relative h-[36rem] w-full max-w-[42rem] overflow-hidden">
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[11rem] w-[11rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-300/40 bg-cyan-500/10" />

        <motion.div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-200/45 bg-black/35 px-7 py-5 text-center"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <p className="text-soft text-xs uppercase tracking-[0.25em]">Core</p>
          <p className="neon-title text-2xl font-bold">Skills</p>
        </motion.div>

        {orbitGroups.map((orbit) => (
          <motion.div
            key={orbit.title}
            className="absolute inset-0"
            animate={{ rotate: orbit.clockwise === false ? -360 : 360 }}
            transition={{ duration: orbit.duration, repeat: Infinity, ease: "linear" }}
          >
            <div
              className="pointer-events-none absolute left-1/2 top-1/2 rounded-full border border-cyan-300/10"
              style={{
                width: `${orbit.radius * 2}px`,
                height: `${orbit.radius * 2}px`,
                transform: "translate(-50%, -50%)",
              }}
            />

            {orbit.skills.map((skill, index) => {
              const angle = (360 / orbit.skills.length) * index

              return (
                <div
                  key={`${orbit.title}-${skill}`}
                  className="absolute left-1/2 top-1/2"
                  style={{ transform: `translate(-50%, -50%) rotate(${angle}deg) translateX(${orbit.radius}px)` }}
                >
                  <motion.div
                    className="rounded-full border border-cyan-300/40 bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-cyan-200 shadow-[0_0_12px_rgba(0,245,255,0.3)]"
                    animate={{
                      rotate: orbit.clockwise === false ? [0 - angle, 360 - angle] : [0 - angle, -360 - angle],
                    }}
                    transition={{ duration: orbit.duration, repeat: Infinity, ease: "linear" }}
                  >
                    {skill}
                  </motion.div>
                </div>
              )
            })}
          </motion.div>
        ))}
      </div>
    </section>
  )
}
