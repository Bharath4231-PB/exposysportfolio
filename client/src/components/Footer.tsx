import { Mail, Phone, MapPin, Linkedin, Facebook, Youtube, Instagram } from 'lucide-react';

interface FooterProps {
  onNavigate?: (section: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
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
              <h4 className="font-semibold mb-4 text-white font-[Space_Grotesk]">Quick Links</h4>
              <ul className="space-y-2 text-sm flex flex-col items-start">
                <li>
                  <button
                    onClick={() => onNavigate?.('services')}
                    className="text-white/50 hover:text-[var(--gradient-cyan)] transition-colors duration-300 text-left cursor-pointer"
                  >
                    Services
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => onNavigate?.('careers')}
                    className="text-white/50 hover:text-[var(--gradient-violet)] transition-colors duration-300 text-left cursor-pointer"
                  >
                    Careers
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => onNavigate?.('internship')}
                    className="text-white/50 hover:text-[var(--gradient-rose)] transition-colors duration-300 text-left cursor-pointer"
                  >
                    Internship
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => onNavigate?.('workshop')}
                    className="text-white/50 hover:text-[var(--gradient-emerald)] transition-colors duration-300 text-left cursor-pointer"
                  >
                    Workshop
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => onNavigate?.('admin')}
                    className="text-white/50 hover:text-[var(--gradient-violet)] transition-colors duration-300 text-left cursor-pointer font-semibold"
                  >
                    Admin Portal
                  </button>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="font-semibold mb-4 text-white">Contact</h4>
              <ul className="space-y-2.5 text-sm">
                <li className="flex items-center gap-2 text-white/50 hover:text-[var(--gradient-cyan)] transition-colors duration-300">
                  <Phone size={16} className="text-[var(--gradient-cyan)]" />
                  <a href="tel:+917795207065">+91 7795207065</a>
                </li>
                <li className="flex items-center gap-2 text-white/50 hover:text-[var(--gradient-rose)] transition-colors duration-300">
                  <Mail size={16} className="text-[var(--gradient-rose)]" />
                  <a href="mailto:hr@exposysdata.com">hr@exposysdata.com</a>
                </li>
                <li className="flex items-start gap-2 text-white/50 hover:text-[var(--gradient-emerald)] transition-colors duration-300">
                  <MapPin size={16} className="mt-0.5 text-[var(--gradient-emerald)] flex-shrink-0" />
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Exposys+Data+Labs,+4th+floor,+YVR+Cave,+56,+Kakolu+Rd,+Yelahanka,+Rajanukunte,+Bengaluru,+Karnataka+560064,+India"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="leading-snug"
                  >
                    4th floor, YVR Cave, Kakolu Rd, Rajanukunte, Bengaluru 560064
                  </a>
                </li>
              </ul>
            </div>

            {/* Social Links */}
            <div>
              <h4 className="font-semibold mb-4 text-white">Follow Us</h4>
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://www.facebook.com/Exposysdatalabs/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-white/5 text-white/50 hover:bg-[#1877F2]/20 hover:text-[#1877F2] transition-all duration-300 hover:-translate-y-1"
                  title="Facebook"
                >
                  <Facebook size={20} />
                </a>
                <a
                  href="https://www.instagram.com/exposysdatalabs/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-white/5 text-white/50 hover:bg-[#E1306C]/20 hover:text-[#E1306C] transition-all duration-300 hover:-translate-y-1"
                  title="Instagram"
                >
                  <Instagram size={20} />
                </a>
                <a
                  href="https://www.youtube.com/channel/UCCdSuhhzWqmj9h9uyEl-JSA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-white/5 text-white/50 hover:bg-[#FF0000]/20 hover:text-[#FF0000] transition-all duration-300 hover:-translate-y-1"
                  title="YouTube"
                >
                  <Youtube size={20} />
                </a>
                <a
                  href="https://www.linkedin.com/company/exposys-data-labs/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-white/5 text-white/50 hover:bg-[#0A66C2]/20 hover:text-[#0A66C2] transition-all duration-300 hover:-translate-y-1"
                  title="LinkedIn"
                >
                  <Linkedin size={20} />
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
