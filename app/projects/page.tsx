export default function Projects() {
  return (
    <section className="obsidian-panel mx-auto mt-8 max-w-3xl p-10">
      <h2 className="neon-title mb-4 text-3xl font-bold">Projects</h2>
      <div className="space-y-6">
        <div>
          <h3 className="neon-accent text-xl font-semibold">MNIST Neural Network</h3>
          <p className="text-soft mt-1 leading-7">
            Built a neural network from scratch to classify handwritten digits.
            Available on GitHub, showcasing my understanding of deep learning fundamentals.
          </p>
        </div>
        <div>
          <h3 className="neon-accent text-xl font-semibold">AI Summarizer</h3>
          <p className="text-soft mt-1 leading-7">
            Developed Python scripts to summarize text using transformer models.
            Focused on practical applications of NLP.
          </p>
        </div>
        <div>
          <h3 className="neon-accent text-xl font-semibold">Reinforcement Learning Experiments</h3>
          <p className="text-soft mt-1 leading-7">
            Implemented DCQN and A2C algorithms to explore decision-making in
            simulated environments.
          </p>
        </div>
        <div>
          <h3 className="neon-accent text-xl font-semibold">Internship Backend Projects</h3>
          <p className="text-soft mt-1 leading-7">
            Built full-stack applications during internship using FastAPI and
            PostgreSQL. Not public but demonstrates applied backend skills.
          </p>
        </div>
      </div>
    </section>
  )
}
