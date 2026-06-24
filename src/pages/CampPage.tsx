import { Link } from 'react-router-dom';
import FadeIn from '../components/FadeIn';
import { ArrowRight, Users, Award, Clock, MapPin, Dumbbell, MessageCircle, User } from 'lucide-react';

const weekendSessions = [
  { id: '第一期', dates: '7月10日-7月12日', days: '周五-周日', duration: '3天2晚' },
  { id: '第二期', dates: '7月17日-7月19日', days: '周五-周日', duration: '3天2晚' },
  { id: '第三期', dates: '7月24日-7月26日', days: '周五-周日', duration: '3天2晚' },
];

const weekdaySessions = [
  { id: '第四期', dates: '7月26日-7月31日', days: '周日-周五', duration: '6天5晚' },
  { id: '第五期', dates: '8月02日-8月07日', days: '周日-周五', duration: '6天5晚' },
  { id: '第六期', dates: '8月09日-8月14日', days: '周日-周五', duration: '6天5晚' },
  { id: '第七期', dates: '8月16日-8月21日', days: '周日-周五', duration: '6天5晚' },
  { id: '第八期', dates: '8月23日-8月28日', days: '周日-周五', duration: '6天5晚' },
];

const trainingPlan = [
  { day: '第一天', weekday: '周日', morning: '入营报到', afternoon: '基础脚步 / 原地运球', evening: '开营仪式 · 规章制度', morningLabel: '中午' },
  { day: '第二天', weekday: '周一', morning: '行进间运球', afternoon: '进阶运球', evening: '体能训练' },
  { day: '第三天', weekday: '周二', morning: '三秒区内终结（下线）', afternoon: '三秒区内终结（上线）', evening: '技巧挑战赛' },
  { day: '第四天', weekday: '周三', morning: '投篮技术', afternoon: '防守技术', evening: '投篮大赛' },
  { day: '第五天', weekday: '周四', morning: '组合技术', afternoon: '一对一对抗', evening: '单挑赛' },
  { day: '第六天', weekday: '周五', morning: '综合训练', afternoon: '结营比赛', evening: '' },
];

const dailySchedule = [
  { time: '7:00-7:30', a: '起床/收拾内务', b: '起床/收拾内务' },
  { time: '7:30-8:00', a: '早餐', b: '早餐' },
  { time: '8:00-9:00', a: '自习', b: '自习' },
  { time: '9:00-10:30', a: '自习', b: '训练', highlight: true },
  { time: '10:30-12:00', a: '训练', b: '自习', highlight: true },
  { time: '12:00-12:30', a: '午餐', b: '午餐' },
  { time: '12:30-14:00', a: '午休', b: '午休' },
  { time: '14:00-15:30', a: '自习', b: '训练', highlight: true },
  { time: '15:30-17:00', a: '训练', b: '自习', highlight: true },
  { time: '17:00-17:30', a: '晚餐', b: '晚餐' },
  { time: '17:30-19:30', a: '休息及营地娱乐', b: '休息及营地娱乐' },
  { time: '19:30-20:30', a: '晚间活动', b: '晚间活动' },
  { time: '20:30-21:30', a: '洗漱', b: '洗漱' },
  { time: '21:30', a: '收手机，休息', b: '收手机，休息', end: true },
];

const highlights = [
  { icon: Award, title: '专业场地', desc: '60m²室内篮球室，标准篮球架，防滑地板，专业训练设备齐全' },
  { icon: Users, title: '小班教学', desc: '每期最多8人，分两组训练，师生比1:4，保证每位学员获得充分指导' },
  { icon: Award, title: '专业教练', desc: '主教练刘指导，资深篮球教练团队，持证上岗，科学训练体系' },
  { icon: Clock, title: '全日制管理', desc: '24小时生活老师陪同，封闭式管理，安全保障无忧' },
  { icon: MapPin, title: '优美环境', desc: '延庆龙庆峡山水之间，远离城市喧嚣，沉浸式训练体验' },
  { icon: Dumbbell, title: '体能特训', desc: '专业体能教练指导，科学提升身体素质与运动能力' },
];

export default function CampPage() {
  return (
    <div className="bg-[#0C0C0C] min-h-screen pt-24 pb-20 px-5 sm:px-8 md:px-10">
      <div className="max-w-6xl mx-auto">
        <FadeIn y={30}>
          <div className="flex items-center justify-between mb-16">
            <Link to="/" className="flex items-center gap-2 text-[#D7E2EA]/60 hover:text-[#D7E2EA] transition-colors text-sm">
              <ArrowRight size={16} className="rotate-180" />
              返回首页
            </Link>
          </div>
        </FadeIn>

        {/* Hero */}
        <FadeIn y={40}>
          <h2 className="hero-heading font-black text-center mb-6" style={{ fontSize: 'clamp(2.5rem, 8vw, 120px)' }}>
            篮界暑期特训营
          </h2>
          <div className="max-w-2xl mx-auto mb-20 bg-white/[0.03] rounded-[40px] border border-[#D7E2EA]/10 p-8 md:p-10">
            <p className="text-center text-orange-400 font-bold text-xl mb-6">
              共八期，每期限招8人
            </p>
            <div className="flex items-center justify-center gap-8 mb-4 text-[#D7E2EA]/70 text-base">
              <span className="flex items-center gap-2">
                <User size={18} className="text-orange-400" />
                主教练：刘指导
              </span>
              <span className="flex items-center gap-2">
                <User size={18} className="text-orange-400" />
                负责人：姜老师
              </span>
            </div>
            <p className="text-center text-[#D7E2EA]/60 mb-2 text-base">
              报名🉑微信咨询
            </p>
            <p className="text-center text-[#D7E2EA]/40 text-base">
              📍营地：延庆·龙庆峡 hoopland 篮界民宿（带球馆）
            </p>
          </div>
        </FadeIn>

        {/* 主教练介绍 */}
        <FadeIn y={30}>
          <h3 className="text-[#D7E2EA] font-bold text-center mb-12 text-2xl">— 篮界总教练简介 —</h3>
        </FadeIn>
        <div className="max-w-2xl mx-auto mb-24">
          <FadeIn y={20}>
            <div className="bg-white/5 rounded-[40px] p-8 md:p-10 border border-[#D7E2EA]/10">
              <div className="flex flex-col md:flex-row items-center gap-6 mb-6">
                <div className="w-24 h-24 rounded-full bg-orange-400/10 border-2 border-orange-400/30 flex items-center justify-center flex-shrink-0">
                  <User size={40} className="text-orange-400" />
                </div>
                <div className="text-center md:text-left">
                  <h4 className="text-[#D7E2EA] font-bold text-2xl mb-1">刘新宇教练</h4>
                  <p className="text-[#D7E2EA]/50 text-sm">原王非篮球训练营教练总负责</p>
                </div>
              </div>
              <div className="space-y-2 text-[#D7E2EA]/70 text-sm leading-relaxed">
                <p>北京市昌平职业学校男女高主教练</p>
                <p>2020年北京市锦标赛女子篮球甲组第三名</p>
                <p>2022年北京市锦标赛女子篮球甲组第四名</p>
                <p>2021年-2024年北京市传统校篮球女子高中组第五名</p>
                <p>2024年北京市篮球锦标赛男子甲组第六名</p>
                <p>2024年北京市传统校篮球男子高中组第六名</p>
                <div className="pt-4 mt-4 border-t border-[#D7E2EA]/10">
                  <p className="text-[#D7E2EA]/50 text-xs">
                    篮球学校及球队多名队员考入：北京体育大学、首都体育学院、山东体育学院、吉林师范大学、武汉体育学院、西安体育学院、天津体育学院、上海青年队等，2026年至今。
                  </p>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>

        {/* 训练视频 */}
        <div className="max-w-2xl mx-auto mb-24">
          <FadeIn y={20}>
            <h3 className="text-[#D7E2EA] font-bold text-center mb-6 text-xl">— 教练训练视频 —</h3>
            <video
              src="/videos/training-3.mp4"
              controls
              className="w-full rounded-[40px] border border-[#D7E2EA]/10"
              poster="/images/coach-photo.jpg"
            />
          </FadeIn>
        </div>

        {/* Highlights */}
        <FadeIn y={30}>
          <h3 className="text-[#D7E2EA] font-bold text-center mb-12 text-2xl">— 六大核心优势 —</h3>
        </FadeIn>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-24">
          {highlights.map((item, i) => (
            <FadeIn key={i} delay={i * 0.08} y={20}>
              <div className="bg-white/5 rounded-3xl p-6 border border-[#D7E2EA]/10 hover:border-[#D7E2EA]/25 transition-all h-full">
                <div className="w-12 h-12 rounded-2xl bg-orange-400/10 flex items-center justify-center mb-4">
                  <item.icon size={22} className="text-orange-400" />
                </div>
                <h4 className="text-[#D7E2EA] font-bold text-lg mb-2">{item.title}</h4>
                <p className="text-[#D7E2EA]/50 text-sm leading-relaxed">{item.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* 3天2晚特训班 */}
        <FadeIn y={30}>
          <h3 className="text-[#D7E2EA] font-bold text-center mb-2 text-2xl">
            🏀 篮界3天2晚特训班
          </h3>
          <p className="text-center text-[#D7E2EA]/40 text-sm mb-3">时间：周五至周日</p>
          <p className="text-center text-orange-400 font-bold text-xl mb-10">¥3,380/人</p>
        </FadeIn>
        <div className="grid md:grid-cols-3 gap-5 mb-16 max-w-4xl mx-auto">
          {weekendSessions.map((s, i) => (
            <FadeIn key={i} delay={i * 0.1} y={20}>
              <div className="bg-white/5 rounded-3xl p-6 border border-[#D7E2EA]/10 hover:border-orange-400/30 transition-all text-center">
                <div className="text-orange-400 font-black text-3xl mb-3">{s.id}</div>
                <div className="text-[#D7E2EA] font-bold text-lg mb-1">{s.dates}</div>
                <div className="text-[#D7E2EA]/40 text-sm">{s.days} · {s.duration}</div>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* 6天5晚特训班 */}
        <FadeIn y={30}>
          <h3 className="text-[#D7E2EA] font-bold text-center mb-2 text-2xl">
            🏀 篮界6天5晚特训班
          </h3>
          <p className="text-center text-[#D7E2EA]/40 text-sm mb-3">时间：周日至周五</p>
          <p className="text-center text-orange-400 font-bold text-xl mb-10">¥6,580/人</p>
        </FadeIn>
        <div className="grid md:grid-cols-3 gap-5 mb-24 max-w-4xl mx-auto">
          {weekdaySessions.map((s, i) => (
            <FadeIn key={i} delay={i * 0.08} y={20}>
              <div className="bg-white/5 rounded-3xl p-6 border border-[#D7E2EA]/10 hover:border-orange-400/30 transition-all text-center">
                <div className="text-orange-400 font-black text-3xl mb-3">{s.id}</div>
                <div className="text-[#D7E2EA] font-bold text-lg mb-1">{s.dates}</div>
                <div className="text-[#D7E2EA]/40 text-sm">{s.days} · {s.duration}</div>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* 每日训练计划 */}
        <FadeIn y={30}>
          <h3 className="text-[#D7E2EA] font-bold text-center mb-4 text-2xl">— 每日训练计划 —</h3>
          <p className="text-center text-[#D7E2EA]/40 text-sm mb-12">6天系统训练，从基础到实战，循序渐进</p>
        </FadeIn>
        <div className="max-w-2xl mx-auto mb-16 space-y-4">
          {trainingPlan.map((row, i) => (
            <FadeIn key={i} delay={i * 0.08} y={15}>
              <div className="bg-white/[0.03] rounded-2xl border border-[#D7E2EA]/10 overflow-hidden">
                {/* 日期行 */}
                <div className="flex items-center gap-3 px-5 py-4 border-b border-[#D7E2EA]/5">
                  <span className="text-orange-400 font-bold text-base">{row.day}</span>
                  <span className="text-[#D7E2EA]/30 text-sm">{row.weekday}</span>
                </div>
                {/* 内容行 */}
                <div className="grid grid-cols-3 divide-x divide-[#D7E2EA]/5">
                  <div className="p-4">
                    <div className="text-[#D7E2EA]/30 text-xs mb-2">{row.morningLabel || '上午'}</div>
                    <div className="text-[#D7E2EA]/80 text-sm leading-relaxed">{row.morning}</div>
                  </div>
                  <div className="p-4">
                    <div className="text-[#D7E2EA]/30 text-xs mb-2">下午</div>
                    <div className="text-[#D7E2EA]/80 text-sm leading-relaxed">{row.afternoon}</div>
                  </div>
                  <div className="p-4">
                    <div className="text-[#D7E2EA]/30 text-xs mb-2">晚上</div>
                    <div className="text-[#D7E2EA]/80 text-sm leading-relaxed">{row.evening || '—'}</div>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* 每日作息分组 */}
        <FadeIn y={30}>
          <h3 className="text-[#D7E2EA] font-bold text-center mb-4 text-2xl">— 每日作息分组 —</h3>
          <p className="text-center text-[#D7E2EA]/40 text-sm mb-12">A组4人 / B组4人 轮换训练，训练时段交替进行</p>
        </FadeIn>
        <div className="max-w-2xl mx-auto mb-24 overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-[#D7E2EA]/20">
                <th className="text-left py-3 px-4 text-[#D7E2EA]/50 font-medium text-xs w-32">时间</th>
                <th className="text-center py-3 px-4 text-orange-400 font-bold text-sm">A组-4人</th>
                <th className="text-center py-3 px-4 text-[#D7E2EA] font-bold text-sm">B组-4人</th>
              </tr>
            </thead>
            <tbody>
              {dailySchedule.map((row, i) => (
                <tr key={i} className={`border-b border-[#D7E2EA]/5 hover:bg-white/[0.03] transition-colors ${row.end ? 'opacity-60' : ''}`}>
                  <td className="py-3 px-4 text-[#D7E2EA]/40 text-sm font-mono">{row.time}</td>
                  <td className={`py-3 px-4 text-center text-sm ${row.highlight && row.a === '训练' ? 'text-orange-400 font-semibold' : 'text-[#D7E2EA]/60'}`}>{row.a}</td>
                  <td className={`py-3 px-4 text-center text-sm ${row.highlight && row.b === '训练' ? 'text-orange-400 font-semibold' : 'text-[#D7E2EA]/60'}`}>{row.b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* CTA */}
        <FadeIn y={30}>
          <div className="text-center bg-white/5 rounded-[40px] p-10 md:p-14 border border-[#D7E2EA]/10">
            <MessageCircle size={40} className="text-orange-400 mx-auto mb-4" />
            <h3 className="text-[#D7E2EA] font-bold text-2xl mb-3">报名咨询</h3>
            <p className="text-[#D7E2EA]/50 mb-3 max-w-md mx-auto">
              负责人：姜老师
            </p>
            <p className="text-[#D7E2EA]/40 mb-8 max-w-md mx-auto text-sm">
              共八期，每期限招8人，名额有限，先到先得！
            </p>
            <a href="tel:13121578060" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-base font-bold text-[#0C0C0C] bg-orange-400 hover:bg-orange-500 transition-all">
              微信/电话咨询
              <ArrowRight size={18} />
            </a>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}