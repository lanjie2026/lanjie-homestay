import { useEffect, useRef } from 'react';

const images = [
  '/images/hero-1.jpg',
  '/images/hero-2.jpg',
  '/images/hero-3.jpg',
  '/images/hero-4.jpg',
  '/images/hero-5.jpg',
  '/images/hero-6.jpg',
  '/images/room-1.jpg',
  '/images/room-2.jpg',
  '/images/room-3.jpg',
  '/images/room-4.jpg',
  '/images/room-5.jpg',
  '/images/room-6.jpg',
  '/images/room-7.jpg',
  '/images/room-8.jpg',
  '/images/facility-basketball.jpg',
  '/images/facility-basement-1.jpg',
  '/images/facility-basement-2.jpg',
  '/images/facility-basement-3.jpg',
  '/images/facility-gym.jpg',
  '/images/facility-pool.jpg',
  '/images/facility-terrace.jpg',
];

const row1Images = images.slice(0, 7);
const row2Images = images.slice(7, 14);
const row3Images = images.slice(14, 21);

function MarqueeRow({ images: imgs, direction }: { images: string[]; direction: 'left' | 'right' }) {
  const rowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!rowRef.current) return;
      const sectionTop = rowRef.current.parentElement?.getBoundingClientRect().top ?? 0;
      const offset = (window.scrollY - sectionTop + window.innerHeight) * 0.3;
      const translateX = direction === 'right' ? offset - 200 : -(offset - 200);
      rowRef.current.style.transform = `translateX(${translateX}px)`;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [direction]);

  const tripled = [...imgs, ...imgs, ...imgs];

  return (
    <div className="overflow-hidden">
      <div
        ref={rowRef}
        className="flex gap-3"
        style={{ willChange: 'transform' }}
      >
        {tripled.map((url, i) => (
          <img
            key={i}
            src={url}
            alt=""
            loading="lazy"
            className="w-[420px] h-[270px] rounded-2xl object-cover flex-shrink-0"
          />
        ))}
      </div>
    </div>
  );
}

export default function MarqueeSection() {
  return (
    <section className="bg-[#0C0C0C] pt-24 sm:pt-32 md:pt-40 pb-10 overflow-hidden">
      <div className="flex flex-col gap-3">
        <MarqueeRow images={row1Images} direction="right" />
        <MarqueeRow images={row2Images} direction="left" />
        <MarqueeRow images={row3Images} direction="right" />
      </div>
    </section>
  );
}