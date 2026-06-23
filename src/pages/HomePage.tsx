import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Hero from '../components/Hero';
import RoomCard from '../components/RoomCard';
import ReviewCard from '../components/ReviewCard';
import { rooms } from '../data/rooms';
import { reviews } from '../data/reviews';
import {
  Gamepad2,
  Dumbbell,
  Flame,
  Monitor,
  Users,
  Utensils,
  Star,
  ArrowRight,
  Waves,
} from 'lucide-react';

const features = [
  {
    icon: Dumbbell,
    title: '独立篮球室',
    desc: '60m²专业篮球室，层高6米，全天候畅享运动激情',
  },
  {
    icon: Gamepad2,
    title: 'Switch游戏区',
    desc: '二层配备Switch游戏机，与好友共享欢乐时光',
  },
  {
    icon: Monitor,
    title: '电竞房',
    desc: '专业电竞主机，畅玩《黑神话：悟空》等3A大作',
  },
  {
    icon: Waves,
    title: '庭院泳池',
    desc: '夏季开放庭院泳池，清凉一夏',
  },
  {
    icon: Flame,
    title: '烧烤派对',
    desc: '庭院可做烧烤派对，柴锅、烤全羊机、烧烤炉一应俱全',
  },
  {
    icon: Users,
    title: '多功能会议',
    desc: '10人以上会议室，可容纳20人餐厅，开放式厨房',
  },
];

const stats = [
  { value: '8', label: '精品客房' },
  { value: '14', label: '舒适床位' },
  { value: '20', label: '最大容纳' },
  { value: '1300', label: '建筑面积m²' },
];

const featuredRooms = rooms.filter((r) => r.featured);

export default function HomePage() {
  return (
    <div className="bg-white">
      <Hero />

      {/* Stats Bar */}
      <section className="relative -mt-20 z-10">
        <div className="max-w-5xl mx-auto px-6">
          <div className="bg-white rounded-2xl shadow-xl shadow-gray-200/50 grid grid-cols-2 md:grid-cols-4 divide-x divide-gray-100">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="py-8 text-center"
              >
                <div className="text-3xl md:text-4xl font-bold text-gray-900">{stat.value}</div>
                <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-50 text-orange-600 text-xs font-medium mb-6">
                运动主题 · 延庆高端民宿
              </div>
              <h2 className="text-3xl md:text-5xl font-bold text-gray-900 leading-tight mb-6">
                北京篮界民宿
                <span className="block text-orange-500">运动与生活的完美融合</span>
              </h2>
              <p className="text-gray-500 leading-relaxed mb-8 text-base">
                建筑面积1300平米，占地面积600平米，民宿分为两层及地下室。独立篮球室、地下室超大活动区、庭院泳池、烧烤派对区、电竞房、会议室——这里不止是住宿，更是运动爱好者的理想聚集地。
              </p>
              <Link
                to="/rooms"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-full text-sm font-semibold hover:bg-orange-500 transition-all duration-300"
              >
                查看全部客房
                <ArrowRight size={16} />
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-2xl overflow-hidden">
                <img
                  src="/images/facility-basketball.jpg"
                  alt="北京篮界民宿"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-4 shadow-lg">
                <div className="flex items-center gap-2">
                  <Star size={16} className="fill-orange-400 text-orange-400" />
                  <span className="text-sm font-semibold text-gray-900">4.9</span>
                  <span className="text-xs text-gray-400">· 超赞房东</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              六大核心优势
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              从运动到娱乐，从美食到会议，为您提供一站式度假体验
            </p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl p-8 hover:shadow-lg transition-shadow border border-gray-100 group"
              >
                <div className="w-12 h-12 rounded-xl bg-orange-50 flex items-center justify-center mb-5 group-hover:bg-orange-500 transition-colors">
                  <feature.icon size={22} className="text-orange-500 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Basement Section */}
      <section className="py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative order-2 md:order-1"
            >
              <div className="aspect-[4/3] rounded-2xl overflow-hidden">
                <img
                  src="/images/facility-basement.jpg"
                  alt="地下室活动区"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-1 md:order-2"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                130m² 地下室
                <span className="block text-orange-500">超大活动区</span>
              </h2>
              <div className="space-y-4 text-gray-500 text-sm leading-relaxed">
                <div className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-2 shrink-0" />
                  <span>台球桌一张，与好友切磋技艺</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-2 shrink-0" />
                  <span>专业健身房器材，度假也不耽误训练</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-2 shrink-0" />
                  <span>自动麻将机，国粹娱乐一应俱全</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Facility Gallery */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              设施一览
            </h2>
            <p className="text-gray-500">全方位运动度假体验，每一处都值得探索</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="lg:col-span-2"
            >
              <div className="relative rounded-2xl overflow-hidden aspect-[16/9] group">
                <img
                  src="/images/facility-pool.jpg"
                  alt="庭院泳池"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6">
                  <h3 className="text-white text-xl font-bold">庭院泳池</h3>
                  <p className="text-white/70 text-sm mt-1">夏季开放，清凉一夏</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <div className="relative rounded-2xl overflow-hidden aspect-[4/5] group">
                <img
                  src="/images/facility-gym.jpg"
                  alt="健身房"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6">
                  <h3 className="text-white text-xl font-bold">专业健身房</h3>
                  <p className="text-white/70 text-sm mt-1">度假不耽误训练</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <div className="relative rounded-2xl overflow-hidden aspect-[4/5] group">
                <img
                  src="/images/facility-terrace.jpg"
                  alt="二层露台"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6">
                  <h3 className="text-white text-xl font-bold">二层露台</h3>
                  <p className="text-white/70 text-sm mt-1">观星赏月，惬意时光</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="lg:col-span-2"
            >
              <div className="relative rounded-2xl overflow-hidden aspect-[16/9] group">
                <video
                  src="/images/video-tour.mp4"
                  controls
                  poster="/images/facility-basketball.jpg"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-6 left-6 pointer-events-none">
                  <span className="px-3 py-1.5 rounded-full bg-white/90 text-xs font-medium text-gray-900 backdrop-blur-sm">
                    视频导览
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Rooms Preview */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
                精选客房
              </h2>
              <p className="text-gray-500">8间客房，14个床位，最多可容纳20人</p>
            </div>
            <Link
              to="/rooms"
              className="hidden md:flex items-center gap-2 text-sm font-medium text-gray-900 hover:text-orange-500 transition-colors"
            >
              查看全部
              <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredRooms.map((room, i) => (
              <RoomCard key={room.id} room={room} index={i} />
            ))}
          </div>
          <div className="mt-8 text-center md:hidden">
            <Link
              to="/rooms"
              className="inline-flex items-center gap-2 text-sm font-medium text-gray-900 hover:text-orange-500"
            >
              查看全部客房
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              住客评价
            </h2>
            <p className="text-gray-500">听听他们怎么说</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.slice(0, 3).map((review, i) => (
              <ReviewCard key={review.id} review={review} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gray-900">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              准备好开启您的
              <span className="text-orange-500">运动之旅</span>了吗？
            </h2>
            <p className="text-gray-400 mb-10 max-w-lg mx-auto">
              8间精品客房，篮球场、泳池、电竞、烧烤，一站式运动度假体验
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/rooms"
                className="px-8 py-4 bg-orange-500 text-white rounded-full font-semibold text-sm tracking-wide hover:bg-orange-400 transition-all duration-300"
              >
                立即预订
              </Link>
              <a
                href="tel:010-8888-6666"
                className="px-8 py-4 border border-white/20 text-white rounded-full font-semibold text-sm tracking-wide hover:bg-white/10 transition-all duration-300"
              >
                致电咨询
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}