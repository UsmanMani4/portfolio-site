export default function Blog() {
  return (
    <section className="obsidian-panel mx-auto mt-8 max-w-3xl p-10">
      <h2 className="neon-title mb-4 text-3xl font-bold">Blog</h2>
      <div className="space-y-10">
        
        <article>
          <h3 className="neon-accent text-2xl font-semibold">Why AI Needs Intent Over Automation</h3>
          <p className="text-soft mt-2 leading-7">
            Intelligent systems should prioritize meaningful outcomes rather than blind automation. In this post,
            I explore the philosophy behind my tagline, “Engineering with Intent & Intelligence over Automation.”
            I discuss how intent-driven AI can create solutions that align with human values, reduce wasted effort,
            and foster trust in technology.
          </p>
          <p className="text-soft mt-2 leading-7">
            Examples include reinforcement learning agents that optimize for long-term goals, and NLP models
            designed to enhance communication rather than just generate text. The future of AI lies not in
            replacing humans, but in amplifying human decision-making with purposeful intelligence.
          </p>
          <p className="text-xs text-cyan-300 mt-2">Posted on April 2026 • Tags: AI Philosophy, Automation</p>
        </article>

        <article>
          <h3 className="neon-accent text-2xl font-semibold">Getting Started with Reinforcement Learning</h3>
          <p className="text-soft mt-2 leading-7">
            Reinforcement Learning (RL) is a powerful paradigm where agents learn by interacting with environments.
            This beginner-friendly guide introduces core concepts like states, actions, rewards, and policies.
          </p>
          <p className="text-soft mt-2 leading-7">
            I share insights from my own experiments implementing Deep Q-Networks (DCQN) and Advantage Actor-Critic (A2C).
            These projects highlight how RL can be applied to games, robotics, and decision-making systems.
            Along the way, I explain common challenges such as exploration vs. exploitation and reward shaping.
          </p>
        </article>

        <article>
          <h3 className="neon-accent text-2xl font-semibold">Building Smarter Backends with FastAPI</h3>
          <p className="text-soft mt-2 leading-7">
            FastAPI has become my go-to framework for backend development. In this post, I explain how its
            asynchronous design, type hints, and automatic documentation make it ideal for AI-driven applications.
          </p>
          <p className="text-soft mt-2 leading-7">
            I walk through examples of integrating FastAPI with machine learning models, connecting to PostgreSQL,
            and deploying APIs that serve predictions in real-time. This approach ensures scalability and
            maintainability while keeping development fast and efficient.
          </p>
        </article>

      </div>
    </section>
  )
}
