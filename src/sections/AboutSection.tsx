import React from 'react';
import { GraduationCap, Cpu, BookOpen, Layers } from 'lucide-react';
import { FadeIn } from '../components/FadeIn';
import { AnimatedText } from '../components/AnimatedText';

export const AboutSection: React.FC = () => {
  const bioText = "I'm Abhishek Goud Jeripothula, a passionate Creative Web Designer and Frontend Developer from Telangana, India, currently pursuing a Bachelor of Technology in Artificial Intelligence & Data Science at ACE Engineering College. I specialize in designing and developing premium, high-converting websites that combine elegant UI, smooth animations, responsive layouts, and exceptional user experiences. My focus is on creating digital products that not only look visually stunning but also help businesses build trust, improve engagement, and grow online. Every project I build follows a modern design philosophy inspired by Apple, Vercel, Stripe, and Awwwards—emphasizing clean interfaces, thoughtful interactions, performance, accessibility, and pixel-perfect craftsmanship.";

  const specializations = [
    'Premium Website Design',
    'Frontend Development',
    'UI/UX Design',
    'Landing Pages',
    'Business Websites',
    'Restaurant Websites',
    'Dental Clinic Websites',
    'Portfolio Websites',
    'Responsive Web Design',
    'Motion & Interaction Design'
  ];

  const techStack = [
    { category: 'Frontend', items: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React', 'Next.js'] },
    { category: 'Styling & Animation', items: ['Tailwind CSS', 'GSAP', 'Framer Motion', 'Three.js'] },
    { category: 'Backend', items: ['Supabase'] },
    { category: 'Design Tools', items: ['Figma', 'Adobe Photoshop', 'Canva'] },
    { category: 'Dev Tools', items: ['Git', 'GitHub', 'VS Code', 'Vercel'] }
  ];

  return (
    <section 
      id="about" 
      className="min-h-screen w-full relative flex flex-col items-center justify-center bg-[#0C0C0C] px-5 sm:px-8 md:px-10 py-24 overflow-hidden"
    >
      {/* Absolute Decorative 3D Corner Images */}
      {/* Top Left: Moon */}
      <FadeIn
        delay={0.1}
        x={-80}
        y={0}
        duration={0.9}
        className="absolute top-[3%] left-[1%] sm:left-[2%] md:left-[4%] z-10 w-[120px] sm:w-[160px] md:w-[210px] pointer-events-none select-none opacity-40 md:opacity-100"
      >
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png"
          alt="3D Moon Decor"
          className="w-full object-contain"
        />
      </FadeIn>

      {/* Bottom Left: 3D Object */}
      <FadeIn
        delay={0.25}
        x={-80}
        y={0}
        duration={0.9}
        className="absolute bottom-[4%] left-[2%] sm:left-[4%] md:left-[6%] z-10 w-[100px] sm:w-[140px] md:w-[180px] pointer-events-none select-none opacity-40 md:opacity-100"
      >
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png"
          alt="3D Shape Decor"
          className="w-full object-contain"
        />
      </FadeIn>

      {/* Top Right: Lego Icon */}
      <FadeIn
        delay={0.15}
        x={80}
        y={0}
        duration={0.9}
        className="absolute top-[3%] right-[1%] sm:right-[2%] md:right-[4%] z-10 w-[120px] sm:w-[160px] md:w-[210px] pointer-events-none select-none opacity-40 md:opacity-100"
      >
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png"
          alt="3D Lego Decor"
          className="w-full object-contain"
        />
      </FadeIn>

      {/* Bottom Right: 3D Group */}
      <FadeIn
        delay={0.3}
        x={80}
        y={0}
        duration={0.9}
        className="absolute bottom-[4%] right-[2%] sm:right-[4%] md:right-[6%] z-10 w-[130px] sm:w-[170px] md:w-[220px] pointer-events-none select-none opacity-40 md:opacity-100"
      >
        <img
          src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png"
          alt="3D Group Decor"
          className="w-full object-contain"
        />
      </FadeIn>

      {/* Content Wrapper */}
      <div className="flex flex-col items-center z-20 max-w-5xl w-full text-center">
        {/* Heading */}
        <FadeIn delay={0} y={40} className="mb-10 sm:mb-14 md:mb-16">
          <h2 
            className="hero-heading font-black uppercase leading-none tracking-tight block"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            About me
          </h2>
        </FadeIn>

        {/* Scroll Reveal Narrative Paragraph */}
        <div 
          className="max-w-[720px] w-full mb-16 sm:mb-20 md:mb-24 px-4 text-center"
          style={{ fontSize: 'clamp(0.95rem, 1.8vw, 1.3rem)' }}
        >
          <AnimatedText
            text={bioText}
            className="text-[#D7E2EA] font-medium leading-relaxed"
          />
        </div>

        {/* Grid: Education, Specializations, and Tech Stack */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full text-left mt-8">
          {/* Card 1: Education & Specialization */}
          <FadeIn delay={0.2} y={30} className="flex flex-col gap-8">
            {/* Education Subcard */}
            <div className="bg-[#111115] border border-[#2d2d34] p-6 sm:p-8 rounded-3xl relative overflow-hidden flex-1 flex flex-col justify-between">
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-6 border-b border-[#2d2d34] pb-2 font-mono flex items-center gap-2">
                  <GraduationCap size={16} className="text-[#D7E2EA]/60" />
                  <span>Education Ledger</span>
                </h3>
                <h4 className="text-lg sm:text-xl font-bold uppercase text-[#D7E2EA]">
                  Bachelor of Technology (B.Tech)
                </h4>
                <p className="text-sm text-emerald-400 font-medium mt-1">
                  Artificial Intelligence & Data Science
                </p>
              </div>
              <div className="mt-6 border-t border-[#2d2d34]/60 pt-4">
                <p className="text-xs text-[#D7E2EA]/50 uppercase tracking-widest font-mono">Institution</p>
                <p className="text-sm sm:text-base font-semibold text-white">ACE Engineering College</p>
                <p className="text-xs text-[#D7E2EA]/60 font-light">Hyderabad, Telangana, India</p>
              </div>
            </div>

            {/* Specializations Subcard */}
            <div className="bg-[#111115] border border-[#2d2d34] p-6 sm:p-8 rounded-3xl flex-1">
              <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4 border-b border-[#2d2d34] pb-2 font-mono flex items-center gap-2">
                <Layers size={16} className="text-[#D7E2EA]/60" />
                <span>Specialization Realms</span>
              </h3>
              <div className="flex flex-wrap gap-2">
                {specializations.map((spec) => (
                  <span 
                    key={spec}
                    className="px-3 py-1.5 bg-[#17171f] border border-[#26262d] rounded-full text-xs font-light text-[#D7E2EA]/80 hover:border-[#D7E2EA]/30 hover:text-white transition-colors select-none"
                  >
                    {spec}
                  </span>
                ))}
              </div>
            </div>
          </FadeIn>

          {/* Card 2: Tech Stack Dashboard */}
          <FadeIn delay={0.3} y={30} className="bg-[#111115] border border-[#2d2d34] p-6 sm:p-8 rounded-3xl flex flex-col justify-between">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-6 border-b border-[#2d2d34] pb-2 font-mono flex items-center gap-2">
                <Cpu size={16} className="text-[#D7E2EA]/60" />
                <span>Tech Stack Matrix</span>
              </h3>
              
              <div className="space-y-5">
                {techStack.map((category) => (
                  <div key={category.category}>
                    <h4 className="text-[10px] font-mono uppercase tracking-wider text-[#D7E2EA]/40 mb-2">
                      {category.category}
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {category.items.map((tech) => (
                        <span 
                          key={tech} 
                          className="px-2.5 py-1 bg-[#1a1a22] border border-[#2d2d34]/60 rounded text-xs font-medium tracking-wide text-[#D7E2EA]/85 hover:bg-[#D7E2EA]/10 hover:text-white transition-colors select-none"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="mt-8 border-t border-[#2d2d34]/60 pt-4 flex items-center gap-2 text-xs text-[#D7E2EA]/50 font-mono uppercase">
              <BookOpen size={12} />
              <span>Constantly evolving and learning new tools</span>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};
