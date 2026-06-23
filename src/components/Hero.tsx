import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const heroSlides = [
  {
    video: '/images/video-main.mp4',
    image: '/images/facility-basketball.jpg',
    title: '篮界 · 运动主题民宿',
    subtitle: '延庆高端运动民宿，篮球、泳池、电竞、烧烤一站式度假',
  },
  {
    image: '/images/facility-basement.jpg',
    title: '130m² 超大活动区',
    subtitle: '地下室台球、健身房、麻将机，娱乐设施一应俱全',
  },
  {
    image: '/images/facility-pool.jpg',
    title: '庭院泳池与烧烤',
    subtitle: '夏季泳池畅游，庭院柴锅烧烤，聚会派对首选',
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const goTo = useCallback(
    (index: number) => {
      if (isTransitioning) return;
      setIsTransitioning(true);
      setCurrent(index);
      setTimeout(() => setIsTransitioning(false), 700);
    },
    [isTransitioning]
  );

  const next = useCallback(() => goTo((current + 1) % heroSlides.length), [current, goTo]);
  const prev = useCallback(() => goTo((current - 1 + heroSlides.length) % heroSlides.length), [current, goTo]);

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section className="relative h-screen overflow-hidden">
      {heroSlides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-700 ${
            index === current ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {slide.video && index === current ? (
            <video
              src={slide.video}
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-full object-cover"
            />
          ) : (
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/70" />
        </div>
      ))}

      <div className="absolute inset-0 flex items-center">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white/90 text-xs tracking-widest mb-8">
              <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
              BEIJING LANJIE HOMESTAY
            </div>
            <h1
              key={current}
              className="text-5xl md:text-7xl font-bold text-white leading-tight mb-6 animate-fade-in"
            >
              {heroSlides[current].title}
            </h1>
            <p
              key={`sub-${current}`}
              className="text-lg md:text-xl text-white/70 leading-relaxed mb-10 animate-fade-in"
            >
              {heroSlides[current].subtitle}
            </p>
            <div className="flex gap-4 animate-fade-in">
              <Link
                to="/rooms"
                className="px-8 py-4 bg-orange-500 text-white rounded-full font-semibold text-sm tracking-wide hover:bg-orange-400 transition-all duration-300 hover:shadow-lg hover:shadow-orange-500/25"
              >
                浏览客房
              </Link>
              <a
                href="#features"
                className="px-8 py-4 border border-white/30 text-white rounded-full font-semibold text-sm tracking-wide hover:bg-white/10 transition-all duration-300"
              >
                了解更多
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => goTo(index)}
            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
              index === current ? 'bg-orange-500 w-8' : 'bg-white/40 hover:bg-white/70'
            }`}
          />
        ))}
      </div>

      <button
        onClick={prev}
        className="absolute left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all hidden md:flex"
      >
        <ChevronLeft size={20} />
      </button>
      <button
        onClick={next}
        className="absolute right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all hidden md:flex"
      >
        <ChevronRight size={20} />
      </button>
    </section>
  );
}