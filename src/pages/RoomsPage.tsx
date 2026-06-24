import { Link } from 'react-router-dom';
import FadeIn from '../components/FadeIn';
import { ArrowRight, MapPin, Users, Bed } from 'lucide-react';

const rooms = [
  {
    number: '01',
    name: '一层亲子大床房',
    theme: '11号 流川枫',
    price: '¥499',
    floor: '1层',
    capacity: '3人',
    bed: '大床 1.8m×2.2m',
    img: '/images/room-1.jpg',
  },
  {
    number: '02',
    name: '一层双床特价房',
    theme: '14号 三井',
    price: '¥469',
    floor: '1层',
    capacity: '2人',
    bed: '双床 1.2m×2m',
    img: '/images/room-2.jpg',
  },
  {
    number: '03',
    name: '二层亲子大床房',
    theme: '八一队 12号',
    price: '¥599',
    floor: '2层',
    capacity: '3人',
    bed: '大床 1.8m×2.2m',
    img: '/images/room-3.jpg',
  },
  {
    number: '04',
    name: '二层亲子大床房',
    theme: '湖人队 24号',
    price: '¥599',
    floor: '2层',
    capacity: '3人',
    bed: '大床 1.8m×2.2m',
    img: '/images/room-4.jpg',
  },
  {
    number: '05',
    name: '二层标间',
    theme: '23号 公牛队',
    price: '¥599',
    floor: '2层',
    capacity: '2人',
    bed: '大床 1.2m×2m',
    img: '/images/room-5.jpg',
  },
  {
    number: '06',
    name: '二层标间',
    theme: '30号 勇士队',
    price: '¥599',
    floor: '2层',
    capacity: '2人',
    bed: '大床 1.35m×2.2m',
    img: '/images/room-6.jpg',
  },
  {
    number: '07',
    name: '二层双床特价房',
    theme: '34号 凯尔特人',
    price: '¥469',
    floor: '2层',
    capacity: '2人',
    bed: '双床 1.2m×2m',
    img: '/images/room-7.jpg',
  },
  {
    number: '08',
    name: '宿舍房',
    theme: '团队出行首选',
    price: '¥--',
    floor: '2层',
    capacity: '6人',
    bed: '上下铺 ×3',
    img: '/images/room-8.jpg',
  },
];

export default function RoomsPage() {
  return (
    <div className="bg-[#0C0C0C] min-h-screen pt-24 pb-20 px-5 sm:px-8 md:px-10">
      <div className="max-w-7xl mx-auto">
        <FadeIn y={30}>
          <div className="flex items-center justify-between mb-16">
            <Link
              to="/"
              className="flex items-center gap-2 text-[#D7E2EA]/60 hover:text-[#D7E2EA] transition-colors text-sm"
            >
              <ArrowRight size={16} className="rotate-180" />
              返回首页
            </Link>
          </div>
        </FadeIn>

        <FadeIn y={40}>
          <h2
            className="hero-heading font-black uppercase text-center mb-6"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            客房
          </h2>
          <p className="text-center text-[#D7E2EA]/50 mb-16 max-w-xl mx-auto" style={{ fontSize: 'clamp(0.9rem, 1.5vw, 1.2rem)' }}>
            8间篮球主题客房，每一间都是篮球文化的独特诠释
          </p>
        </FadeIn>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rooms.map((room, i) => (
            <FadeIn key={room.number} delay={i * 0.08} y={30}>
              <div className="group bg-white/5 rounded-[30px] overflow-hidden border border-[#D7E2EA]/10 hover:border-[#D7E2EA]/30 transition-all duration-500">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={room.img}
                    alt={room.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-5 sm:p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[#D7E2EA]/30 font-black text-lg">{room.number}</span>
                    <span className="text-orange-400 text-sm font-medium">{room.theme}</span>
                  </div>
                  <h3 className="text-[#D7E2EA] font-bold text-lg mb-3">{room.name}</h3>
                  <div className="flex flex-wrap gap-3 text-xs text-[#D7E2EA]/40 mb-4">
                    <span className="flex items-center gap-1">
                      <MapPin size={12} /> {room.floor}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users size={12} /> {room.capacity}
                    </span>
                    <span className="flex items-center gap-1">
                      <Bed size={12} /> {room.bed}
                    </span>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-[#D7E2EA]/10">
                    <span className="hero-heading font-bold text-xl">{room.price}</span>
                    <Link
                      to="/#booking"
                      className="text-xs text-[#D7E2EA]/50 hover:text-orange-400 transition-colors"
                    >
                      预订 →
                    </Link>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </div>
  );
}