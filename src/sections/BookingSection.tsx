import { useState } from 'react';
import FadeIn from '../components/FadeIn';
import { Calendar, Users, Phone, Home } from 'lucide-react';

const roomOptions = [
  { value: 'family-1f', label: '一层亲子大床房 - ¥499/晚' },
  { value: 'twin-1f', label: '一层双床特价房 - ¥469/晚' },
  { value: 'family-2f-a', label: '二层亲子大床房(八一队) - ¥599/晚' },
  { value: 'family-2f-b', label: '二层亲子大床房(湖人队) - ¥599/晚' },
  { value: 'standard-2f-a', label: '二层标间(公牛队) - ¥599/晚' },
  { value: 'standard-2f-b', label: '二层标间(勇士队) - ¥599/晚' },
  { value: 'twin-2f', label: '二层双床特价房 - ¥469/晚' },
];

export default function BookingSection() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    room: '',
    checkIn: '',
    checkOut: '',
    guests: '2',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('预订信息已提交，我们会尽快与您联系！');
  };

  return (
    <section
      id="booking"
      className="bg-white rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 relative z-10 px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32"
    >
      <h2
        className="text-[#0C0C0C] font-black uppercase text-center mb-16 sm:mb-20 md:mb-28"
        style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
      >
        预订
      </h2>

      <FadeIn y={30}>
        <div className="max-w-2xl mx-auto">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-[#0C0C0C]/70 mb-2">
                  <Users size={14} /> 姓名
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="请输入姓名"
                  className="w-full px-4 py-3 rounded-2xl border border-[#0C0C0C]/15 bg-white text-[#0C0C0C] placeholder:text-[#0C0C0C]/30 focus:outline-none focus:border-orange-400 transition-colors"
                />
              </div>
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-[#0C0C0C]/70 mb-2">
                  <Phone size={14} /> 手机号
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  placeholder="请输入手机号"
                  className="w-full px-4 py-3 rounded-2xl border border-[#0C0C0C]/15 bg-white text-[#0C0C0C] placeholder:text-[#0C0C0C]/30 focus:outline-none focus:border-orange-400 transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-[#0C0C0C]/70 mb-2">
                <Home size={14} /> 选择客房
              </label>
              <select
                name="room"
                value={formData.room}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-2xl border border-[#0C0C0C]/15 bg-white text-[#0C0C0C] focus:outline-none focus:border-orange-400 transition-colors appearance-none"
              >
                <option value="">请选择客房</option>
                {roomOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-[#0C0C0C]/70 mb-2">
                  <Calendar size={14} /> 入住日期
                </label>
                <input
                  type="date"
                  name="checkIn"
                  value={formData.checkIn}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-2xl border border-[#0C0C0C]/15 bg-white text-[#0C0C0C] focus:outline-none focus:border-orange-400 transition-colors"
                />
              </div>
              <div>
                <label className="flex items-center gap-2 text-sm font-medium text-[#0C0C0C]/70 mb-2">
                  <Calendar size={14} /> 离店日期
                </label>
                <input
                  type="date"
                  name="checkOut"
                  value={formData.checkOut}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-2xl border border-[#0C0C0C]/15 bg-white text-[#0C0C0C] focus:outline-none focus:border-orange-400 transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="flex items-center gap-2 text-sm font-medium text-[#0C0C0C]/70 mb-2">
                <Users size={14} /> 入住人数
              </label>
              <input
                type="number"
                name="guests"
                value={formData.guests}
                onChange={handleChange}
                min="1"
                max="6"
                required
                className="w-full px-4 py-3 rounded-2xl border border-[#0C0C0C]/15 bg-white text-[#0C0C0C] focus:outline-none focus:border-orange-400 transition-colors"
              />
            </div>

            <button
              type="submit"
              className="w-full relative rounded-full font-medium uppercase tracking-widest text-white px-8 py-4 text-sm md:text-base"
              style={{
                background: 'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
                boxShadow: '0px 4px 4px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset',
                outline: '2px solid #0C0C0C',
                outlineOffset: '-3px',
              }}
            >
              提交预订
            </button>

            <p className="text-center text-[#0C0C0C]/40 text-sm">
              或直接致电：<a href="tel:13121578060" className="text-orange-500 hover:underline">13121578060</a>
            </p>
          </form>
        </div>
      </FadeIn>
    </section>
  );
}