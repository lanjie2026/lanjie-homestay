import { Link } from 'react-router-dom';
import FadeIn from '../components/FadeIn';
import { Calendar, Users, Award, Clock, ArrowRight } from 'lucide-react';

const camps = [
  {
    title: '周末特训营',
    period: '7月 - 8月',
    duration: '3天2晚',
    capacity: '每期限8人',
    age: '8-18岁',
    price: '¥3,380/人',
    badge: '周五-周日',
    features: ['篮球基本功强化', '投篮姿势矫正', '1v1对抗技巧', '团队配合训练', '结营考核+证书'],
  },
  {
    title: '平时特训营',
    period: '7月 - 8月',
    duration: '6天5晚',
    capacity: '每期限8人',
    age: '8-18岁',
    price: '¥6,580/人',
    badge: '周日-周五',
    features: ['专业篮球教练指导', '每日2场训练赛', '体能特训课程', '篮球理论教学', '结营比赛+证书'],
  },
];

const highlights = [
  { icon: Award, title: '专业场地', desc: '60m²室内篮球室，标准篮球架，防滑地板' },
  { icon: Users, title: '小班教学', desc: '每期最多8人，分两组训练' },
  { icon: Award, title: '专业教练', desc: '资深篮球教练团队，科学训练体系' },
  { icon: Clock, title: '全日制管理', desc: '24小时生活老师陪同，安全保障' },
];

export default function CampSection() {
  return (
    <section id="camp" className="bg-[#0C0C0C] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32">
      <h2
        className="hero-heading font-black uppercase text-center mb-16 sm:mb-20 md:mb-28"
        style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
      >
        篮球特训营
      </h2>

      {/* Highlights */}
      <div className="max-w-5xl mx-auto mb-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {highlights.map((item, i) => (
            <FadeIn key={i} delay={i * 0.1} y={20}>
              <div className="text-center p-6">
                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mx-auto mb-4">
                  <item.icon size={24} className="text-orange-400" />
                </div>
                <h3 className="text-lg font-bold text-[#D7E2EA] mb-2">{item.title}</h3>
                <p className="text-sm text-[#D7E2EA]/50">{item.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>

      {/* Camps */}
      <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
        {camps.map((camp, i) => (
          <FadeIn key={i} delay={i * 0.2} y={30}>
            <div className="bg-white/5 rounded-[40px] p-6 md:p-8 border border-[#D7E2EA]/10 hover:border-[#D7E2EA]/30 transition-all h-full flex flex-col">
              <div className="flex items-center gap-2 mb-4">
                <Calendar size={18} className="text-orange-400" />
                <span className="text-sm text-orange-400 font-medium">{camp.period}</span>
                <span className="text-[#D7E2EA]/30">|</span>
                <span className="text-sm text-[#D7E2EA]/50">{camp.duration}</span>
                <span className="ml-auto px-2.5 py-0.5 rounded-full text-xs font-semibold bg-orange-400/20 text-orange-400">
                  {camp.badge}
                </span>
              </div>
              <h3 className="text-2xl font-bold text-[#D7E2EA] mb-3">{camp.title}</h3>
              <div className="flex flex-wrap gap-3 mb-4 text-sm text-[#D7E2EA]/50">
                <span className="flex items-center gap-1">
                  <Users size={14} /> {camp.capacity}
                </span>
                <span className="flex items-center gap-1">
                  <Award size={14} /> {camp.age}
                </span>
              </div>
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-[#D7E2EA]/70 mb-2">课程内容：</h4>
                <div className="grid grid-cols-2 gap-1.5">
                  {camp.features.map((f, j) => (
                    <div key={j} className="flex items-center gap-1.5 text-sm text-[#D7E2EA]/50">
                      <div className="w-1.5 h-1.5 rounded-full bg-orange-400 flex-shrink-0" />
                      {f}
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-[#D7E2EA]/10">
                <span className="text-2xl font-bold text-orange-400">{camp.price}</span>
                <a
                  href="tel:13121578060"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-[#D7E2EA] border-2 border-[#D7E2EA] hover:bg-[#D7E2EA]/10 transition-all"
                >
                  立即咨询
                  <ArrowRight size={14} />
                </a>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>

      {/* 了解更多链接 */}
      <div className="text-center mt-12">
        <Link
          to="/camp"
          className="inline-flex items-center gap-2 px-8 py-3 rounded-full text-sm font-semibold text-[#D7E2EA] border-2 border-[#D7E2EA] hover:bg-[#D7E2EA]/10 transition-all"
        >
          了解更多
          <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}