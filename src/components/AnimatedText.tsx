import { useRef } from 'react';
import { motion, useScroll } from 'framer-motion';

interface AnimatedTextProps {
  text: string;
  className?: string;
}

export default function AnimatedText({ text, className = '' }: AnimatedTextProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.8', 'end 0.2'],
  });

  return (
    <p ref={ref} className={`relative ${className}`}>
      {text.split('').map((char, i) => {
        const start = i / text.length;
        const end = start + 1 / text.length;
        return (
          <motion.span
            key={i}
            className="inline"
            style={{
              opacity: scrollYProgress,
              // @ts-expect-error - framer-motion CSS variables
              '--start': start,
              '--end': end,
            }}
            initial={{ opacity: 0.2 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{
              opacity: {
                duration: 0.5,
                delay: start * 1.5,
                ease: 'easeOut',
              },
            }}
          >
            {char === ' ' ? '\u00A0' : char}
          </motion.span>
        );
      })}
    </p>
  );
}