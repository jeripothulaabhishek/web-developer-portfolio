import React, { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';
import { FadeIn } from '../components/FadeIn';
import { LiveProjectButton } from '../components/LiveProjectButton';

interface StackingCard {
  num: string;
  category: string;
  name: string;
  liveUrl: string;
  img1: string;
  img2: string;
  img3: string;
}

const projects: StackingCard[] = [
  {
    num: '01',
    category: 'Restaurant Website',
    name: 'La Vie En Rose Cafe',
    liveUrl: 'https://la-vie-en-rose-cafe-website.vercel.app/',
    img1: 'https://api.microlink.io/?url=https%3A%2F%2Fla-vie-en-rose-cafe-website.vercel.app&screenshot=true&embed=screenshot.url',
    img2: 'https://api.microlink.io/?url=https%3A%2F%2Fla-vie-en-rose-cafe-website.vercel.app&screenshot=true&embed=screenshot.url',
    img3: 'https://api.microlink.io/?url=https%3A%2F%2Fla-vie-en-rose-cafe-website.vercel.app&screenshot=true&embed=screenshot.url'
  },
  {
    num: '02',
    category: 'Construction Company Website',
    name: 'MGR Constructions',
    liveUrl: 'https://mgr-constructions.vercel.app/',
    img1: 'https://api.microlink.io/?url=https%3A%2F%2Fmgr-constructions.vercel.app&screenshot=true&embed=screenshot.url',
    img2: 'https://api.microlink.io/?url=https%3A%2F%2Fmgr-constructions.vercel.app&screenshot=true&embed=screenshot.url',
    img3: 'https://api.microlink.io/?url=https%3A%2F%2Fmgr-constructions.vercel.app&screenshot=true&embed=screenshot.url'
  },
  {
    num: '03',
    category: 'Dental Clinic Website',
    name: 'SmileCraft Dental Clinic',
    liveUrl: 'https://smilecraft-dental-clinic-azure.vercel.app/',
    img1: 'https://api.microlink.io/?url=https%3A%2F%2Fsmilecraft-dental-clinic-azure.vercel.app&screenshot=true&embed=screenshot.url',
    img2: 'https://api.microlink.io/?url=https%3A%2F%2Fsmilecraft-dental-clinic-azure.vercel.app&screenshot=true&embed=screenshot.url',
    img3: 'https://api.microlink.io/?url=https%3A%2F%2Fsmilecraft-dental-clinic-azure.vercel.app&screenshot=true&embed=screenshot.url'
  }
];

interface CardProps {
  card: StackingCard;
  index: number;
  totalCards: number;
  scrollYProgress: MotionValue<number>;
}

const Card: React.FC<CardProps> = ({ card, index, totalCards, scrollYProgress }) => {
  // Scale formula: targetScale = 1 - (totalCards - 1 - index) * 0.03
  const targetScale = 1 - (totalCards - 1 - index) * 0.03;
  
  // Card scales down as scroll progress moves from its trigger threshold to the end
  const scale = useTransform(
    scrollYProgress,
    [index / totalCards, 1],
    [1, targetScale]
  );

  return (
    <div className="h-[85vh] w-full flex items-center justify-center sticky top-24 md:top-32">
      <motion.div
        style={{
          scale,
          top: `calc(10vh + ${index * 28}px)`,
        }}
        className="w-full max-w-5xl rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-6 sm:p-8 md:p-10 flex flex-col justify-between shadow-2xl overflow-hidden h-[70vh]"
      >
        {/* Top Row */}
        <div className="flex justify-between items-center w-full mb-6">
          <div className="flex items-center space-x-6">
            {/* Number (huge) */}
            <div className="text-4xl sm:text-6xl md:text-7xl font-black text-[#D7E2EA] select-none leading-none">
              {card.num}
            </div>
            <div>
              <span className="text-[10px] sm:text-xs font-mono uppercase tracking-widest text-[#D7E2EA]/50 block mb-1">
                {card.category}
              </span>
              <h3 className="text-xl sm:text-3xl font-bold uppercase text-white tracking-wide">
                {card.name}
              </h3>
            </div>
          </div>
          <a href={card.liveUrl} target="_blank" rel="noopener noreferrer">
            <LiveProjectButton />
          </a>
        </div>

        {/* Bottom Row: Two-Column Image Grid */}
        <div className="grid grid-cols-10 gap-4 sm:gap-6 flex-1 min-h-0 overflow-hidden w-full">
          {/* Left Column (40% width / 4 cols) */}
          <div className="col-span-4 flex flex-col justify-between h-full gap-4">
            <div 
              className="w-full overflow-hidden rounded-[20px] sm:rounded-[30px] md:rounded-[40px] border border-[#2d2d34]"
              style={{ height: 'clamp(110px, 16vw, 230px)' }}
            >
              <img
                src={card.img1}
                alt={`${card.name} feature 1`}
                className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
            </div>
            <div 
              className="w-full overflow-hidden rounded-[20px] sm:rounded-[30px] md:rounded-[40px] border border-[#2d2d34]"
              style={{ height: 'clamp(140px, 22vw, 340px)' }}
            >
              <img
                src={card.img2}
                alt={`${card.name} feature 2`}
                className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
            </div>
          </div>

          {/* Right Column (60% width / 6 cols) */}
          <div className="col-span-6 h-full overflow-hidden rounded-[20px] sm:rounded-[30px] md:rounded-[40px] border border-[#2d2d34]">
            <img
              src={card.img3}
              alt={`${card.name} hero mockup`}
              className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export const ProjectsSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll progress of the entire stacking area
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end']
  });

  return (
    <section 
      ref={containerRef}
      className="bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 pt-24 pb-32 px-5 sm:px-8 md:px-10 relative z-30 flex flex-col items-center w-full"
    >
      <div className="max-w-5xl w-full flex flex-col items-center">
        {/* Section Heading */}
        <FadeIn delay={0} y={40} className="mb-10 text-center">
          <h2 
            className="hero-heading font-black uppercase leading-none tracking-tight block"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            Project
          </h2>
        </FadeIn>

        {/* Sticky Stacking Card List */}
        <div className="w-full flex flex-col relative">
          {projects.map((card, index) => (
            <Card
              key={card.num}
              card={card}
              index={index}
              totalCards={projects.length}
              scrollYProgress={scrollYProgress}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
