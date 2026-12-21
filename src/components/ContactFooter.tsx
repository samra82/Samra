import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Send } from 'lucide-react';
import { SOCIAL_LINKS } from '../data/portfolio';

const EASE = [0.16, 1, 0.3, 1] as const;

export function ContactFooter() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Mentorship & Guidance');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SOCIAL_LINKS.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please share your name, email, and a short note before sending.');
      return;
    }
    if (!email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setMessage('');
    setSubmitted(false);
  };

  return (
    <footer
      id="contact"
      className="border-t border-zinc-800/80 bg-[#0C0C0F] pt-20 pb-10 lg:pt-28 lg:pb-12"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Direct contact & verified profiles */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, ease: EASE }}
            className="flex flex-col justify-between lg:col-span-5"
          >
            <div>
              <p className="font-mono text-xs tabular-nums text-[#F2B705]">05. Contact</p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-zinc-100 sm:text-4xl">
                Let&rsquo;s build something thoughtful together.
              </h2>
              <p className="mt-4 max-w-[44ch] text-sm leading-[1.7] text-zinc-400 sm:text-base">
                Open to AI startup mentoring, product collaborations, speaking or teaching sessions,
                and conversations on agentic systems and human-AI interaction.
              </p>

              {/* Direct copyable email row */}
              <div className="mt-8 flex items-center justify-between gap-4 border-y border-zinc-800/90 py-4">
                <a
                  href={`mailto:${SOCIAL_LINKS.email}`}
                  className="font-mono text-sm text-zinc-100 transition-colors hover:text-[#F2B705] truncate"
                >
                  {SOCIAL_LINKS.email}
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-zinc-800 px-3 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-600 hover:text-white whitespace-nowrap shrink-0"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#F2B705]" />
                      <span className="text-[#F2B705]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6 text-sm font-medium text-zinc-300">
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border-b border-zinc-700 pb-0.5 transition-colors hover:border-[#F2B705] hover:text-zinc-100"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border-b border-zinc-700 pb-0.5 transition-colors hover:border-[#F2B705] hover:text-zinc-100"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>

          {/* Right column: Working client-side inquiry form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
            className="lg:col-span-7"
          >
            <div className="rounded-2xl border border-zinc-800/90 bg-[#111114] p-6 sm:p-8">
              {submitted ? (
                <div className="flex min-h-[300px] flex-col items-start justify-center">
                  <p className="font-mono text-xs text-[#F2B705]">Message Draft Ready</p>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-zinc-100">
                    Thank you, {name}.
                  </h3>
                  <p className="mt-3 max-w-[48ch] text-sm leading-relaxed text-zinc-400">
                    Your note about <span className="text-zinc-200">{topic}</span> has been
                    captured locally. To deliver it directly right now, launch your email client or
                    reach out on LinkedIn.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-4">
                    <a
                      href={`mailto:${SOCIAL_LINKS.email}?subject=${encodeURIComponent(
                        `[${topic}] from ${name}`,
                      )}&body=${encodeURIComponent(`${message}\n\n— ${name} (${email})`)}`}
                      className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#F2B705] px-5 text-xs font-semibold text-[#09090B] transition-colors hover:bg-[#FACC15]"
                    >
                      <span>Open in Email Client</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="inline-flex h-10 items-center rounded-lg border border-zinc-700 px-4 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-500 hover:text-white"
                    >
                      Write Another Note
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-1.5 block text-xs font-medium text-zinc-300">Name</span>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="h-11 w-full rounded-lg border border-zinc-800 bg-[#09090B] px-3.5 text-sm text-zinc-100 placeholder:text-zinc-600 transition-colors focus:border-[#F2B705] focus:outline-none"
                      />
                    </label>
                    <label className="block">
                      <span className="mb-1.5 block text-xs font-medium text-zinc-300">Email</span>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@domain.com"
                        className="h-11 w-full rounded-lg border border-zinc-800 bg-[#09090B] px-3.5 text-sm text-zinc-100 placeholder:text-zinc-600 transition-colors focus:border-[#F2B705] focus:outline-none"
                      />
                    </label>
                  </div>

                  <label className="block">
                    <span className="mb-1.5 block text-xs font-medium text-zinc-300">Topic</span>
                    <select
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="h-11 w-full rounded-lg border border-zinc-800 bg-[#09090B] px-3.5 text-sm text-zinc-100 transition-colors focus:border-[#F2B705] focus:outline-none"
                    >
                      <option>Mentorship &amp; Guidance</option>
                      <option>AI Product Collaboration</option>
                      <option>Speaking or Workshop</option>
                      <option>Warraq &amp; Publishing</option>
                    </select>
                  </label>

                  <label className="block">
                    <span className="mb-1.5 block text-xs font-medium text-zinc-300">Message</span>
                    <textarea
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share a brief note about what you're building or exploring."
                      className="w-full rounded-lg border border-zinc-800 bg-[#09090B] px-3.5 py-3 text-sm text-zinc-100 placeholder:text-zinc-600 transition-colors focus:border-[#F2B705] focus:outline-none"
                    />
                  </label>

                  {error && (
                    <p role="alert" className="text-xs text-[#FACC15]">
                      {error}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <p className="text-xs text-zinc-500">Karachi, Pakistan · Remote worldwide</p>
                    <button
                      type="submit"
                      className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#F2B705] px-6 text-sm font-semibold text-[#09090B] transition-colors hover:bg-[#FACC15] whitespace-nowrap shrink-0"
                    >
                      <span>Prepare Note</span>
                      <Send className="h-4 w-4" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>

        {/* Quiet copyright row */}
        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-zinc-800/80 pt-8 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} Samra Shafiq. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#work" className="transition-colors hover:text-zinc-200">
              Work
            </a>
            <a href="#expertise" className="transition-colors hover:text-zinc-200">
              Expertise
            </a>
            <a href="#mentoring" className="transition-colors hover:text-zinc-200">
              Mentoring
            </a>
            <a href="#top" className="transition-colors hover:text-zinc-200">
              Back to Top
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
