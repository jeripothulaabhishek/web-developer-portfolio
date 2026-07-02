import React, { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';

interface AnimatedTextProps {
  text: string;
  className?: string;
}

export const AnimatedText: React.FC<AnimatedTextProps> = ({ text, className = '' }) => {
  const containerRef = useRef<HTMLParagraphElement>(null);
  
  // Track scroll progress of this container with specified offset
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.8', 'end 0.2']
  });

  const characters = text.split('');
  const totalLength = characters.length;

  return (
    <p 
      ref={containerRef} 
      className={`flex flex-wrap justify-center text-center select-none ${className}`}
    >
      {characters.map((char, index) => {
        // Distribute character reveal triggers across the scroll progress
        // Introduce small overlaps so the text reveals smoothly instead of rigidly
        const start = index / totalLength;
        const end = Math.min(1, (index + 8) / totalLength);
        
        return (
          <Character 
            key={index} 
            char={char} 
            progress={scrollYProgress} 
            range={[start, end]} 
          />
        );
      })}
    </p>
  );
};

interface CharacterProps {
  char: string;
  progress: MotionValue<number>;
  range: [number, number];
}

const Character: React.FC<CharacterProps> = ({ char, progress, range }) => {
  // Map container scroll progress to opacity between 0.2 and 1.0
  const opacity = useTransform(progress, range, [0.2, 1]);

  return (
    <span className="relative inline-block whitespace-pre">
      {/* Invisible placeholder to preserve layout/wrapping */}
      <span className="opacity-0 pointer-events-none">{char === ' ' ? '\u00A0' : char}</span>
      {/* Absolute positioned active character */}
      <motion.span 
        style={{ opacity }} 
        className="absolute top-0 left-0"
      >
        {char === ' ' ? '\u00A0' : char}
      </motion.span>
    </span>
  );
};
