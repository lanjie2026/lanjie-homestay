import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Users, User, Phone, Mail } from 'lucide-react';
import { Room } from '../types';

interface BookingFormProps {
  room: Room;
}

export default function BookingForm({ room }: BookingFormProps) {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    checkIn: '',
    checkOut: '',
    guests: 1,
    name: '',
    phone: '',
    email: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const today = new Date().toISOString().split('T')[0];

  const handleChange = (field: string, value: string | number) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const calculateNights = () => {
    if (!form.checkIn || !form.checkOut) return 0;
    const start = new Date(form.checkIn);
    const end = new Date(form.checkOut);
    return Math.max(0, Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)));
  };

  const nights = calculateNights();
  const totalPrice = nights * room.price;

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!form.checkIn) newErrors.checkIn = '请选择入住日期';
    if (!form.checkOut) newErrors.checkOut = '请选择离店日期';
    if (form.checkIn && form.checkOut && new Date(form.checkOut) <= new Date(form.checkIn)) {
      newErrors.checkOut = '离店日期必须晚于入住日期';
    }
    if (form.guests < 1 || form.guests > room.capacity) {
      newErrors.guests = `最多可住${room.capacity}人`;
    }
    if (!form.name.trim()) newErrors.name = '请输入姓名';
    if (!form.phone.trim()) newErrors.phone = '请输入手机号';
    if (!form.email.trim()) newErrors.email = '请输入邮箱';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) newErrors.email = '邮箱格式不正确';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const booking = {
      id: Date.now().toString(),
      roomId: room.id,
      roomName: room.name,
      ...form,
      totalPrice,
      createdAt: new Date().toISOString(),
    };
    localStorage.setItem('booking', JSON.stringify(booking));
    navigate('/booking/confirm');
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-gray-900">预订房间</h3>
        <div className="text-2xl font-bold text-orange-500">
          ¥{room.price}
          <span className="text-sm font-normal text-gray-400">/晚</span>
        </div>
      </div>

      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="flex items-center gap-1.5 text-xs font-medium text-gray-500 mb-1.5">
              <Calendar size={12} /> 入住日期
            </label>
            <input
              type="date"
              min={today}
              value={form.checkIn}
              onChange={(e) => handleChange('checkIn', e.target.value)}
              className={`w-full px-3 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all ${
                errors.checkIn ? 'border-red-300' : 'border-gray-200'
              }`}
            />
            {errors.checkIn && <p className="text-red-400 text-xs mt-1">{errors.checkIn}</p>}
          </div>
          <div>
            <label className="flex items-center gap-1.5 text-xs font-medium text-gray-500 mb-1.5">
              <Calendar size={12} /> 离店日期
            </label>
            <input
              type="date"
              min={form.checkIn || today}
              value={form.checkOut}
              onChange={(e) => handleChange('checkOut', e.target.value)}
              className={`w-full px-3 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all ${
                errors.checkOut ? 'border-red-300' : 'border-gray-200'
              }`}
            />
            {errors.checkOut && <p className="text-red-400 text-xs mt-1">{errors.checkOut}</p>}
          </div>
        </div>

        <div>
          <label className="flex items-center gap-1.5 text-xs font-medium text-gray-500 mb-1.5">
            <Users size={12} /> 入住人数
          </label>
          <select
            value={form.guests}
            onChange={(e) => handleChange('guests', Number(e.target.value))}
            className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all"
          >
            {Array.from({ length: room.capacity }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>{n}人</option>
            ))}
          </select>
          {errors.guests && <p className="text-red-400 text-xs mt-1">{errors.guests}</p>}
        </div>

        <div>
          <label className="flex items-center gap-1.5 text-xs font-medium text-gray-500 mb-1.5">
            <User size={12} /> 姓名
          </label>
          <input
            type="text"
            placeholder="请输入您的姓名"
            value={form.name}
            onChange={(e) => handleChange('name', e.target.value)}
            className={`w-full px-3 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all ${
              errors.name ? 'border-red-300' : 'border-gray-200'
            }`}
          />
          {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
        </div>

        <div>
          <label className="flex items-center gap-1.5 text-xs font-medium text-gray-500 mb-1.5">
            <Phone size={12} /> 手机号
          </label>
          <input
            type="tel"
            placeholder="请输入手机号"
            value={form.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            className={`w-full px-3 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all ${
              errors.phone ? 'border-red-300' : 'border-gray-200'
            }`}
          />
          {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone}</p>}
        </div>

        <div>
          <label className="flex items-center gap-1.5 text-xs font-medium text-gray-500 mb-1.5">
            <Mail size={12} /> 邮箱
          </label>
          <input
            type="email"
            placeholder="请输入邮箱"
            value={form.email}
            onChange={(e) => handleChange('email', e.target.value)}
            className={`w-full px-3 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all ${
              errors.email ? 'border-red-300' : 'border-gray-200'
            }`}
          />
          {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
        </div>
      </div>

      {nights > 0 && (
        <div className="mt-6 pt-4 border-t border-gray-100 space-y-2 text-sm">
          <div className="flex justify-between text-gray-500">
            <span>¥{room.price} × {nights}晚</span>
            <span>¥{room.price * nights}</span>
          </div>
          <div className="flex justify-between text-gray-500">
            <span>服务费</span>
            <span>已包含</span>
          </div>
          <div className="flex justify-between font-bold text-gray-900 text-base pt-2 border-t border-gray-100">
            <span>总计</span>
            <span className="text-orange-500">¥{totalPrice}</span>
          </div>
        </div>
      )}

      <button
        type="submit"
        className="w-full mt-6 py-3.5 bg-gray-900 text-white rounded-full font-semibold text-sm tracking-wide hover:bg-orange-500 transition-all duration-300"
      >
        确认预订
      </button>
    </form>
  );
}