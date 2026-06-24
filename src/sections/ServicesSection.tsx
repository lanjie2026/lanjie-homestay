import FadeIn from '../components/FadeIn';
import { Dumbbell, Gamepad2, Monitor, Flame, Music, Utensils } from 'lucide-react';

const services = [
  {
    number: '01',
    icon: Dumbbell,
    title: '独立篮球室',
    description:
      '60m²专业篮球室，层高6米，标准篮球架、防滑地板、全天候照明，可容纳6-8人，全天候畅享运动激情。',
  },
  {
    number: '02',
    icon: Gamepad2,
    title: '游戏电竞区',
    description:
      '任天堂Switch主机、专业电竞主机、电竞椅、RGB氛围灯，畅玩热门游戏与3A大作。',
  },
  {
    number: '03',
    icon: Monitor,
    title: '负一层活动室',
    description:
      '台球桌、健身器材、自动麻将机、休闲沙发区，130m²超大空间尽情娱乐。',
  },
  {
    number: '04',
    icon: Flame,
    title: '庭院烧烤',
    description:
      '柴锅灶台、烤全羊机、户外烧烤炉、庭院用餐区，庭院可做烧烤派对，食材一应俱全。',
  },
  {
    number: '05',
    icon: Music,
    title: '影音/会议室/KTV',
    description:
      '专业音响、KTV点歌系统、投影幕布、会议桌椅，满足会议与娱乐双重需求。',
  },
  {
    number: '06',
    icon: Utensils,
    title: '一层中西餐厅',
    description:
      '开放式厨房、中西餐设备、20人大餐桌、酒水吧台，可容纳20人同时用餐。',
  },
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="bg-white rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32"
    >
      <h2
        className="text-[#0C0C0C] font-black uppercase text-center mb-16 sm:mb-20 md:mb-28"
        style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
      >
        六大优势
      </h2>

      <div className="max-w-5xl mx-auto">
        {services.map((service, i) => (
          <FadeIn key={service.number} delay={i * 0.1} y={20}>
            <div
              className={`flex items-start gap-6 sm:gap-8 md:gap-12 py-8 sm:py-10 md:py-12 ${
                i < services.length - 1 ? 'border-b border-[rgba(12,12,12,0.15)]' : ''
              }`}
            >
              <span
                className="font-black text-[#0C0C0C] leading-none flex-shrink-0"
                style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
              >
                {service.number}
              </span>
              <div className="flex flex-col gap-2 sm:gap-3">
                <div className="flex items-center gap-3">
                  <service.icon size={24} className="text-orange-500" />
                  <h3
                    className="font-medium uppercase text-[#0C0C0C]"
                    style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
                  >
                    {service.title}
                  </h3>
                </div>
                <p
                  className="font-light leading-relaxed max-w-2xl"
                  style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)', opacity: 0.6 }}
                >
                  {service.description}
                </p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}