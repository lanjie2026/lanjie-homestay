import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Check, Users, Bed, Ruler, Building2 } from 'lucide-react';
import ImageCarousel from '../components/ImageCarousel';
import BookingForm from '../components/BookingForm';
import { rooms } from '../data/rooms';

export default function RoomDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const room = rooms.find((r) => r.id === id);

  if (!room) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">客房不存在</h1>
          <button
            onClick={() => navigate('/rooms')}
            className="text-orange-500 hover:underline"
          >
            返回客房列表
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="pt-24 pb-8">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <Link
            to="/rooms"
            className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 transition-colors mb-6"
          >
            <ArrowLeft size={16} />
            返回客房列表
          </Link>

          <ImageCarousel images={room.images} className="mb-10" />

          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="px-3 py-1 rounded-full bg-orange-50 text-orange-600 text-xs font-medium">
                    {room.category}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-gray-100 text-gray-600 text-xs font-medium">
                    {room.floor}
                  </span>
                  {room.featured && (
                    <span className="px-3 py-1 rounded-full bg-gray-900 text-white text-xs font-medium">
                      精选推荐
                    </span>
                  )}
                </div>
                <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                  {room.name}
                </h1>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Ruler size={16} className="text-gray-400" />
                    <span>{room.area}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Users size={16} className="text-gray-400" />
                    <span>最多{room.capacity}人</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Bed size={16} className="text-gray-400" />
                    <span>{room.bedType}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Building2 size={16} className="text-gray-400" />
                    <span>{room.floor}</span>
                  </div>
                </div>

                <div className="mb-8">
                  <h2 className="text-lg font-bold text-gray-900 mb-3">房间描述</h2>
                  <p className="text-gray-500 leading-relaxed">{room.description}</p>
                </div>

                <div>
                  <h2 className="text-lg font-bold text-gray-900 mb-4">设施服务</h2>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {room.amenities.map((amenity) => (
                      <div
                        key={amenity}
                        className="flex items-center gap-2 text-sm text-gray-600"
                      >
                        <Check size={14} className="text-orange-500 shrink-0" />
                        {amenity}
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>

            <div className="lg:col-span-1">
              <div className="sticky top-28">
                <BookingForm room={room} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}