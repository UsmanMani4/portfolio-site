import { FaEnvelope, FaLinkedin, FaGithub } from "react-icons/fa"

export default function Contact() {
  return (
    <section className="obsidian-panel mx-auto mt-8 max-w-3xl p-10">
      <h2 className="neon-title mb-4 text-3xl font-bold">Contact</h2>
      <p className="text-soft mb-4">Feel free to reach out for collaborations or opportunities.</p>
      <ul className="text-soft space-y-2">
        <li className="flex items-center gap-2">
          <FaEnvelope className="text-cyan-300" />
          <span>usmanmn261@gmail.com</span>
        </li>
        <li className="flex items-center gap-2">
          <FaLinkedin className="text-cyan-300" />
          <a href="https://www.linkedin.com/in/mui4/" target="_blank" className="hover:text-cyan-200">
            linkedin.com/in/mui4
          </a>
        </li>
        <li className="flex items-center gap-2">
          <FaGithub className="text-cyan-300" />
          <a href="https://github.com/UsmanMani4" target="_blank" className="hover:text-cyan-200">
            github.com/UsmanMani4
          </a>
        </li>
      </ul>

      <form
        name="contact"
        method="POST"
        data-netlify="true"
        className="mt-6 flex flex-col space-y-4"
      >
        <input type="hidden" name="form-name" value="contact" />
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          className="rounded border border-cyan-300/30 bg-black/30 p-2 text-slate-100 placeholder:text-slate-400"
        />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          className="rounded border border-cyan-300/30 bg-black/30 p-2 text-slate-100 placeholder:text-slate-400"
        />
        <textarea
          name="message"
          placeholder="Your Message"
          className="rounded border border-cyan-300/30 bg-black/30 p-2 text-slate-100 placeholder:text-slate-400"
        ></textarea>
        <button
          type="submit"
          className="rounded border border-cyan-300/30 bg-cyan-400/10 px-6 py-2 font-semibold text-cyan-200 transition hover:bg-cyan-400/20"
        >
          Send
        </button>
      </form>
    </section>
  )
}
