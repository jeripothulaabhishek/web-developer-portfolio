import React from 'react';
import { Mail, Github, Linkedin, ArrowUp } from 'lucide-react';
import { FadeIn } from '../components/FadeIn';

export const ContactSection: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = () => {
    const topEl = document.getElementById('root');
    if (topEl) {
      topEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="contact" 
      className="bg-[#0C0C0C] border-t border-[#1d1d24] text-[#D7E2EA] px-6 sm:px-10 py-16 md:py-24 w-full relative z-30 overflow-hidden flex flex-col items-center"
    >
      <div className="max-w-5xl w-full flex flex-col md:flex-row justify-between items-center md:items-start gap-12">
        {/* Left column: Branding & CTA */}
        <div className="flex flex-col text-center md:text-left max-w-lg">
          <FadeIn delay={0} y={20}>
            <span className="text-xs uppercase tracking-widest text-[#D7E2EA]/50 font-mono mb-2 block">
              Final CTA
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase mb-4 text-white leading-tight">
              Let&apos;s build something extraordinary together.
            </h2>
            <p className="text-sm font-light text-[#D7E2EA]/60 leading-relaxed mb-6">
              Whether you&apos;re launching a startup, growing your business, or creating a premium digital experience, I&apos;m ready to turn your vision into a high-performance website that stands out.
            </p>
          </FadeIn>

          {/* Social Icons */}
          <FadeIn delay={0.2} y={20} className="flex justify-center md:justify-start space-x-4">
            <a 
              href="mailto:abhishekjeripothula@gmail.com" 
              className="p-3 bg-[#131317] hover:bg-[#25252e] rounded-full text-[#D7E2EA] border border-[#23232c] hover:text-white transition-all cursor-pointer"
              title="Send Email"
            >
              <Mail size={18} />
            </a>
            <a 
              href="https://github.com/jeripothulaabhishek" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-3 bg-[#131317] hover:bg-[#25252e] rounded-full text-[#D7E2EA] border border-[#23232c] hover:text-white transition-all cursor-pointer"
              title="GitHub"
            >
              <Github size={18} />
            </a>
            <a 
              href="https://linkedin.com/in/abhishek-goud-0b6011281" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-3 bg-[#131317] hover:bg-[#25252e] rounded-full text-[#D7E2EA] border border-[#23232c] hover:text-white transition-all cursor-pointer"
              title="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
          </FadeIn>
        </div>

        {/* Right column: Stylized Information Card */}
        <FadeIn delay={0.1} y={20} className="w-full max-w-md bg-[#111115] border border-[#2d2d34] rounded-3xl p-6 sm:p-8 relative">
          <div className="absolute top-4 right-4 flex items-center space-x-1.5 select-none">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest font-semibold">Available for Work</span>
          </div>

          <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-6 border-b border-[#2d2d34] pb-2 font-mono">
            Contact Ledger
          </h3>

          <div className="space-y-4">
            <div>
              <span className="text-[10px] font-mono text-[#D7E2EA]/40 uppercase tracking-wider block">Direct Email</span>
              <a href="mailto:abhishekjeripothula@gmail.com" className="text-sm sm:text-base font-medium hover:underline text-[#D7E2EA]">
                abhishekjeripothula@gmail.com
              </a>
            </div>

            <div>
              <span className="text-[10px] font-mono text-[#D7E2EA]/40 uppercase tracking-wider block">Phone Contact</span>
              <a href="tel:+919581331113" className="text-sm sm:text-base text-[#D7E2EA] font-light hover:underline block">
                +91 95813 31113
              </a>
            </div>

            <div>
              <span className="text-[10px] font-mono text-[#D7E2EA]/40 uppercase tracking-wider block">WhatsApp Chat</span>
              <a 
                href="https://wa.me/919581331113?text=Hi%20Abhishek%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project." 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-sm sm:text-base text-emerald-400 font-medium hover:underline"
              >
                +91 95813 31113 (Chat Live)
              </a>
            </div>

            <div>
              <span className="text-[10px] font-mono text-[#D7E2EA]/40 uppercase tracking-wider block">Office Location</span>
              <span className="text-sm sm:text-base text-[#D7E2EA] font-light">
                Telangana, India -- Remote Worldwide
              </span>
            </div>

            <div>
              <span className="text-[10px] font-mono text-[#D7E2EA]/40 uppercase tracking-wider block">Availability Scope</span>
              <span className="text-xs text-emerald-400/90 font-light block leading-relaxed mt-1">
                Available for Freelance Projects • Remote Opportunities • Full-Time Roles
              </span>
            </div>
          </div>
        </FadeIn>
      </div>

      {/* Footer copyright bar */}
      <div className="max-w-5xl w-full flex flex-col sm:flex-row justify-between items-center mt-16 md:mt-24 pt-8 border-t border-[#1a1a22] text-xs text-[#D7E2EA]/40 gap-4 font-mono">
        <div>
          &copy; {currentYear} Abhishek Goud Jeripothula. All Rights Reserved.
        </div>
        <div className="flex items-center space-x-6">
          <button 
            onClick={handleScrollToTop} 
            className="flex items-center space-x-1 hover:text-white transition-colors cursor-pointer"
          >
            <span>Back to Top</span>
            <ArrowUp size={12} />
          </button>
        </div>
      </div>
    </section>
  );
};
