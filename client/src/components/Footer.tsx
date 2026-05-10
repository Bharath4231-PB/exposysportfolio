import { Mail, Phone, MapPin, Linkedin, Twitter, Github } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-accent text-accent-foreground mt-20 border-t border-border">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="font-bold text-lg mb-4">Exposys Data Labs</h3>
            <p className="text-sm opacity-90">
              Building the future with AI, Robotics, Blockchain, and Advanced Research Technologies.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#services" className="hover:underline">Services</a></li>
              <li><a href="#careers" className="hover:underline">Careers</a></li>
              <li><a href="#internship" className="hover:underline">Internship</a></li>
              <li><a href="#workshop" className="hover:underline">Workshop</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <Phone size={16} />
                <span>+91 7795207065</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={16} />
                <span>hr@exposysdata.com</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={16} className="mt-0.5" />
                <span>Bengaluru, India</span>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="font-semibold mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <a href="#" className="hover:opacity-80 transition-opacity">
                <Linkedin size={20} />
              </a>
              <a href="#" className="hover:opacity-80 transition-opacity">
                <Twitter size={20} />
              </a>
              <a href="#" className="hover:opacity-80 transition-opacity">
                <Github size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-accent-foreground/20 pt-8">
          <p className="text-center text-sm opacity-75">
            © 2026 Exposys Data Labs. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
