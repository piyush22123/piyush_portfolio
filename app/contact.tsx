"use client"
import { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';
import { Github, Linkedin, Mail, Twitter, Send, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useInView } from './hooks/use-in-view';

const socials = [
  { icon: Github,   label: 'GitHub',   href: 'https://github.com/piyush22123' },
  { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/piyushmalviya/' },
  { icon: Mail,     label: 'Email',    href: 'mailto:malviyapiyush512@gmail.com' },
  { icon: Twitter,  label: 'Twitter',  href: '#' },
];

export default function Contact() {
  const { ref, inView } = useInView();
  const formRef = useRef<HTMLFormElement>(null);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);


const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    setLoading(true);

    emailjs.sendForm(
      "service_m1shccm",
      "template_qnq0kvi",
      formRef.current!,
      "AFRfu8ehlz4UtguH3"
    )
    .then(() => {

      setSent(true);
      setLoading(false);

      setForm({
        name: '',
        email: '',
        message: ''
      });

      setTimeout(() => setSent(false), 4000);

    })
    .catch(() => {
      setLoading(false);
      alert("Failed to send message");
    });
  };


  return (
    <section
      id="contact"
      ref={ref as React.RefObject<HTMLElement>}
      className="bg-[#0a0a0a] py-28 px-6"
    >
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-3 mb-4">
          <span className="h-px w-8 bg-indigo-500" />
          <span className="text-indigo-400 text-sm font-medium tracking-widest uppercase">Contact</span>
        </div>
        <h2 className="text-4xl font-bold text-white mb-12">
          Let&apos;s <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Work Together</span>
        </h2>

        <div
          className={`grid md:grid-cols-2 gap-16 transition-all duration-700 ${
            inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {/* Left */}
          <div className="flex flex-col gap-8">
            <p className="text-gray-400 leading-relaxed">
              I am currently looking for an entry-level Software Developer or Frontend Developer role.
              Feel free to contact me for job opportunities or collaborations.
            </p>
            <div className="flex flex-col gap-4">
              {socials.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target='_blank'
                  className="flex items-center gap-4 group text-gray-400 hover:text-white transition-colors duration-200"
                >
                  <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-indigo-500/50 group-hover:bg-indigo-600/20 transition-all duration-200">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-sm font-medium">{label}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Right: form */}
          <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-5">
            {sent && (
              <div className="flex items-center gap-3 bg-green-600/20 border border-green-500/40 text-green-300 rounded-xl px-4 py-3 text-sm">
                <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                Message sent! I&apos;ll get back to you soon.
              </div>
            )}
            <div className="flex flex-col gap-2">
              <label className="text-sm text-gray-400">Name</label>
              <input
                name="name"
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Your name"
                className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder:text-gray-600
                  focus:outline-none focus:border-indigo-500/60 focus:ring-1 focus:ring-indigo-500/40 transition-all duration-200"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm text-gray-400">Email</label>
              <input
                name="email"
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="your@email.com"
                className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder:text-gray-600
                  focus:outline-none focus:border-indigo-500/60 focus:ring-1 focus:ring-indigo-500/40 transition-all duration-200"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm text-gray-400">Message</label>
              <textarea
                name="message"
                required
                rows={5}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about your project..."
                className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder:text-gray-600 resize-none
                  focus:outline-none focus:border-indigo-500/60 focus:ring-1 focus:ring-indigo-500/40 transition-all duration-200"
              />
            </div>
            <Button
              type="submit"
              disabled={loading}
              className="bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl py-5 text-base font-medium gap-2
                transition-all duration-200 hover:shadow-[0_0_24px_rgba(99,102,241,0.5)]"
            >
              <Send className="w-4 h-4" />
              {loading ? "Sending..." : "Send Message"}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
