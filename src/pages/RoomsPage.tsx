import { useState } from 'react';
import { motion } from 'framer-motion';
import RoomCard from '../components/RoomCard';
import { rooms } from '../data/rooms';

const categories = ['全部', '大床房', '标准间', '主题房', '宿舍房'];
const floors = ['全部', '1层', '2层'];

export default function RoomsPage() {
  const [activeCategory, setActiveCategory] = useState('全部');
  const [activeFloor, setActiveFloor] = useState('全部');

  const filteredRooms = rooms.filter((room) => {
    if (activeCategory !== '全部' && room.category !== activeCategory) return false;
    if (activeFloor !== '全部' && room.floor !== activeFloor) return false;
    return true;
  });

  return (
    <div className="min-h-screen bg-white">
      <div className="pt-32 pb-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
              全部客房
            </h1>
            <p className="text-gray-500">
              8间精品客房 · 14个床位 · 最多可容纳20人
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto mb-4">
            {stats.map((stat, i) => (
              <div key={i} className="text-center py-4 bg-white rounded-xl">
                <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                <div className="text-xs text-gray-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-8">
        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center mb-10">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCategory === cat
                    ? 'bg-gray-900 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            {floors.map((floor) => (
              <button
                key={floor}
                onClick={() => setActiveFloor(floor)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeFloor === floor
                    ? 'bg-orange-500 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {floor}
              </button>
            ))}
          </div>
        </div>

        {/* Results */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRooms.map((room, i) => (
            <RoomCard key={room.id} room={room} index={i} />
          ))}
        </div>

        {filteredRooms.length === 0 && (
          <div className="text-center py-20 text-gray-400">
            暂无符合条件的客房
          </div>
        )}
      </div>
    </div>
  );
}

const stats = [
  { value: '8', label: '客房总数' },
  { value: '14', label: '总床位数' },
  { value: '20', label: '最大容纳' },
  { value: '1300', label: '建筑面积m²' },
];