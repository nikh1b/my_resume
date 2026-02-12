"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { siteConfig } from "@/config/site";

export function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    await new Promise((r) => setTimeout(r, 1200));
    setStatus("sent");
  };

  return (
    <section id="contact" className="relative py-24 px-6 overflow-hidden">
      <div className="absolute inset-0 grid-dots opacity-40" />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-cyan-neon/5 rounded-full blur-[100px]" />
      <div className="relative max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="font-mono text-cyan-neon text-sm tracking-widest uppercase">Contact</span>
          <h2 className="text-4xl font-bold text-white mt-2">Get in touch</h2>
          <p className="text-gray-400 mt-2">Have a project in mind? Let&apos;s talk.</p>
        </motion.div>

        {siteConfig.showContactForm ? (
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-sm text-gray-400 mb-2">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  className="w-full px-4 py-3 rounded-lg bg-black-soft border border-white/10 text-white placeholder-gray-500 focus:border-cyan-neon focus:ring-1 focus:ring-cyan-neon focus:outline-none transition-all"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm text-gray-400 mb-2">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="w-full px-4 py-3 rounded-lg bg-black-soft border border-white/10 text-white placeholder-gray-500 focus:border-cyan-neon focus:ring-1 focus:ring-cyan-neon focus:outline-none transition-all"
                  placeholder="you@example.com"
                />
              </div>
            </div>
            <div>
              <label htmlFor="subject" className="block text-sm text-gray-400 mb-2">
                Subject
              </label>
              <input
                id="subject"
                name="subject"
                type="text"
                className="w-full px-4 py-3 rounded-lg bg-black-soft border border-white/10 text-white placeholder-gray-500 focus:border-cyan-neon focus:ring-1 focus:ring-cyan-neon focus:outline-none transition-all"
                placeholder="Project inquiry"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm text-gray-400 mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                className="w-full px-4 py-3 rounded-lg bg-black-soft border border-white/10 text-white placeholder-gray-500 focus:border-cyan-neon focus:ring-1 focus:ring-cyan-neon focus:outline-none transition-all resize-none"
                placeholder="Tell me about your project..."
              />
            </div>
            <motion.button
              type="submit"
              disabled={status === "sending"}
              className="w-full py-4 rounded-lg bg-cyan-neon/20 border border-cyan-neon/40 text-cyan-neon font-medium hover:bg-cyan-neon/30 hover:shadow-[0_0_20px_rgba(0,255,255,0.3)] disabled:opacity-50 transition-all"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
            >
              {status === "sending" && (
                <span className="inline-block w-4 h-4 border-2 border-cyan-neon border-t-transparent rounded-full animate-spin mr-2 align-middle" />
              )}
              {status === "idle" && "Send Message"}
              {status === "sending" && "Sending..."}
              {status === "sent" && "Message Sent ✓"}
              {status === "error" && "Try Again"}
            </motion.button>
          </motion.form>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <a
              href={siteConfig.social.email}
              className="inline-block px-8 py-4 rounded-lg bg-cyan-neon/20 border border-cyan-neon/40 text-cyan-neon font-medium hover:bg-cyan-neon/30 hover:shadow-[0_0_20px_rgba(0,255,255,0.3)] transition-all"
            >
              Email me
            </a>
          </motion.div>
        )}
      </div>
    </section>
  );
}
