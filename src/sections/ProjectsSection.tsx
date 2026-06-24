import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { MapPin, Users, Bed } from 'lucide-react';
import LiveProjectButton from '../components/LiveProjectButton';

const rooms = [
  {
    number: '01',
    name: '一层亲子大床房',
    theme: '11号 流川枫',
    price: '¥499',
    floor: '1层',
    capacity: '3人',
    bed: '大床 1.8m×2.2m',
    col1Img1: '/images/hero-1.jpg',
    col1Img2: '/images/hero-2.jpg',
    col2Img: '/images/room-1.jpg',
  },
  {
    number: '02',
    name: '二层亲子大床房',
    theme: '湖人队 24号',
    price: '¥599',
    floor: '2层',
    capacity: '3人',
    bed: '大床 1.8m×2.2m',
    col1Img1: '/images/hero-3.jpg',
    col1Img2: '/images/hero-4.jpg',
    col2Img: '/images/room-4.jpg',
  },
  {
    number: '03',
    name: '二层标间',
    theme: '23号 公牛队',
    price: '¥599',
    floor: '2层',
    capacity: '2人',
    bed: '大床 1.2m×2m',
    col1Img1: '/images/hero-5.jpg',
    col1Img2: '/images/hero-6.jpg',
    col2Img: '/images/room-5.jpg',
  },
];

function RoomCard({
  room,
  index,
  totalCards,
}: {
  room: (typeof rooms)[0];
  index: number;
  totalCards: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'start start'],
  });

  const targetScale = 1 - (totalCards - 1 - index) * 0.03;
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

  return (
    <div
      ref={cardRef}
      className="sticky h-[85vh]"
      style={{ top: `${index * 28}px` }}
    >
      <motion.div
        style={{ scale }}
        className="h-full rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:p-6 md:p-8 flex flex-col gap-6"
      >
        {/* Top Row */}
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-4 sm:gap-6">
            <span
              className="font-black text-[#D7E2EA] leading-none"
              style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
            >
              {room.number}
            </span>
            <div className="flex flex-col">
              <span
                className="font-medium uppercase text-[#D7E2EA]"
                style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
              >
                {room.name}
              </span>
              <span className="text-orange-400 text-sm font-medium">{room.theme}</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="hero-heading font-bold text-2xl sm:text-3xl">{room.price}<span className="text-xs text-[#D7E2EA]/40 ml-1">/晚</span></span>
            <LiveProjectButton />
          </div>
        </div>

        {/* Info tags */}
        <div className="flex gap-4 text-[#D7E2EA]/60 text-sm">
          <span className="flex items-center gap-1.5">
            <MapPin size={14} /> {room.floor}
          </span>
          <span className="flex items-center gap-1.5">
            <Users size={14} /> {room.capacity}
          </span>
          <span className="flex items-center gap-1.5">
            <Bed size={14} /> {room.bed}
          </span>
        </div>

        {/* Bottom Row - Image Grid */}
        <div className="flex gap-3 sm:gap-4 flex-1 min-h-0">
          <div className="w-[40%] flex flex-col gap-3 sm:gap-4">
            <img
              src={room.col1Img1}
              alt=""
              className="w-full rounded-[40px] sm:rounded-[50px] md:rounded-[60px] object-cover"
              style={{ height: 'clamp(130px, 16vw, 230px)' }}
            />
            <img
              src={room.col1Img2}
              alt=""
              className="w-full rounded-[40px] sm:rounded-[50px] md:rounded-[60px] object-cover flex-1"
              style={{ minHeight: 'clamp(160px, 22vw, 340px)' }}
            />
          </div>
          <div className="w-[60%]">
            <img
              src={room.col2Img}
              alt={room.name}
              className="w-full h-full rounded-[40px] sm:rounded-[50px] md:rounded-[60px] object-cover"
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function ProjectsSection() {
  return (
    <section
      id="projects"
      className="bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 relative z-10 px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32"
    >
      <h2
        className="hero-heading font-black uppercase text-center mb-16 sm:mb-20 md:mb-28"
        style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
      >
        客房
      </h2>

      <div className="max-w-6xl mx-auto">
        {rooms.map((room, i) => (
          <RoomCard
            key={room.number}
            room={room}
            index={i}
            totalCards={rooms.length}
          />
        ))}
      </div>
    </section>
  );
}