"use client"
import { Github, Linkedin, Mail, Twitter } from 'lucide-react';

const socials = [
  { icon: Github,   label: 'GitHub',   href: 'https://github.com/piyush22123' },
  { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/piyushmalviya/' },
  { icon: Mail,     label: 'Email',    href: 'mailto:malviyapiyush512@gmail.com' },
  { icon: Twitter,  label: 'Twitter',  href: '#' },
];

export default function Footer() {
  return (
    <footer className="bg-[#0f0f0f] border-t border-white/10 py-10 px-6">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        <p className="text-gray-500 text-sm">
          © 2025 <span className="text-white font-medium">Piyush</span>. All rights reserved.
        </p>
        <div className="flex items-center gap-5">
          {socials.map(({ icon: Icon, label, href }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              className="text-gray-500 hover:text-indigo-400 transition-colors duration-200"
            >
              <Icon className="w-4 h-4" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
