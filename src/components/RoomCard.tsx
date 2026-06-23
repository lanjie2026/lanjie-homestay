import { Link } from 'react-router-dom';
import { Users, ArrowRight } from 'lucide-react';
import { Room } from '../types';
import { motion } from 'framer-motion';

interface RoomCardProps {
  room: Room;
  index?: number;
}

export default function RoomCard({ room, index = 0 }: RoomCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group cursor-pointer"
    >
      <Link to={`/rooms/${room.id}`}>
        <div className="relative overflow-hidden rounded-2xl mb-5 aspect-[4/3]">
          <img
            src={room.images[0]}
            alt={room.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          <div className="absolute top-4 left-4">
            <span className="px-3 py-1.5 rounded-full bg-white/90 text-xs font-medium text-gray-900 backdrop-blur-sm">
              {room.category}
            </span>
          </div>
          <div className="absolute bottom-4 left-4 right-4">
            <div className="flex items-end justify-between">
              <div>
                <h3 className="text-white text-xl font-bold">{room.name}</h3>
                <p className="text-white/70 text-sm mt-1">{room.area} · {room.bedType}</p>
              </div>
              <div className="text-right">
                <div className="text-orange-400 text-2xl font-bold">
                  ¥{room.price}
                </div>
                <div className="text-white/50 text-xs">每晚</div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4 text-sm text-gray-500">
            <span className="flex items-center gap-1.5">
              <Users size={14} />
              {room.capacity}人
            </span>
            <span>{room.floor}</span>
          </div>
          <span className="flex items-center gap-1 text-sm font-medium text-gray-900 group-hover:text-orange-500 transition-colors">
            查看详情
            <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}