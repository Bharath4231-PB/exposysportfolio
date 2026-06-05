import { Mail, Phone, MapPin, Linkedin, Twitter, Github } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative mt-20 overflow-hidden">
      {/* Gradient top line */}
      <div className="h-1 w-full bg-gradient-to-r from-[var(--gradient-violet)] via-[var(--gradient-cyan)] to-[var(--gradient-rose)] animate-aurora bg-[length:400%_100%]" />

      <div className="bg-gradient-to-b from-[#1a1033] via-[#12082a] to-[#0a0515] text-white/90">
        <div className="container py-12">

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            {/* Company Info */}
            <div>
              <h3 className="font-bold text-lg mb-4 text-white font-[Space_Grotesk]">Exposys Data Labs</h3>
              <p className="text-sm text-white/50 leading-relaxed">
                Building the future with AI, Robotics, Blockchain, and Advanced Research Technologies.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold mb-4 text-white">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#services" className="text-white/50 hover:text-[var(--gradient-cyan)] transition-colors duration-300">Services</a></li>
                <li><a href="#careers" className="text-white/50 hover:text-[var(--gradient-violet)] transition-colors duration-300">Careers</a></li>
                <li><a href="#internship" className="text-white/50 hover:text-[var(--gradient-rose)] transition-colors duration-300">Internship</a></li>
                <li><a href="#workshop" className="text-white/50 hover:text-[var(--gradient-emerald)] transition-colors duration-300">Workshop</a></li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="font-semibold mb-4 text-white">Contact</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2 text-white/50">
                  <Phone size={16} className="text-[var(--gradient-cyan)]" />
                  <span>+91 7795207065</span>
                </li>
                <li className="flex items-center gap-2 text-white/50">
                  <Mail size={16} className="text-[var(--gradient-rose)]" />
                  <span>hr@exposysdata.com</span>
                </li>
                <li className="flex items-start gap-2 text-white/50">
                  <MapPin size={16} className="mt-0.5 text-[var(--gradient-emerald)]" />
                  <span>Bengaluru, India</span>
                </li>
              </ul>
            </div>

            {/* Social Links */}
            <div>
              <h4 className="font-semibold mb-4 text-white">Follow Us</h4>
              <div className="flex gap-4">
                <a href="#" className="p-2.5 rounded-xl bg-white/5 text-white/50 hover:bg-gradient-to-r hover:from-[var(--gradient-violet)]/20 hover:to-[var(--gradient-cyan)]/20 hover:text-[var(--gradient-violet)] transition-all duration-300 hover:-translate-y-1">
                  <Linkedin size={20} />
                </a>
                <a href="#" className="p-2.5 rounded-xl bg-white/5 text-white/50 hover:bg-gradient-to-r hover:from-[var(--gradient-cyan)]/20 hover:to-[var(--gradient-emerald)]/20 hover:text-[var(--gradient-cyan)] transition-all duration-300 hover:-translate-y-1">
                  <Twitter size={20} />
                </a>
                <a href="#" className="p-2.5 rounded-xl bg-white/5 text-white/50 hover:bg-gradient-to-r hover:from-[var(--gradient-rose)]/20 hover:to-[var(--gradient-violet)]/20 hover:text-[var(--gradient-rose)] transition-all duration-300 hover:-translate-y-1">
                  <Github size={20} />
                </a>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-white/5 pt-8">
            <p className="text-center text-sm text-white/30">
              © 2026 Exposys Data Labs. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
