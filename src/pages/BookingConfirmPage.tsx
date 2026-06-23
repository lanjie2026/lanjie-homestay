import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, ArrowRight, Home } from 'lucide-react';
import { Booking } from '../types';

export default function BookingConfirmPage() {
  const [booking, setBooking] = useState<Booking | null>(null);

  useEffect(() => {
    const data = localStorage.getItem('booking');
    if (data) {
      setBooking(JSON.parse(data));
    }
  }, []);

  if (!booking) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center px-6">
          <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-6">
            <Home size={32} className="text-gray-400" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-4">暂无预订信息</h1>
          <p className="text-gray-500 mb-6">请先选择心仪的客房进行预订</p>
          <Link
            to="/rooms"
            className="inline-flex items-center gap-2 px-6 py-3 bg-orange-500 text-white rounded-full text-sm font-semibold hover:bg-orange-400 transition-all"
          >
            浏览客房
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="pt-32 pb-20">
        <div className="max-w-2xl mx-auto px-6">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, type: 'spring' }}
            className="text-center mb-10"
          >
            <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
              <CheckCircle size={40} className="text-green-500" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-3">预订成功！</h1>
            <p className="text-gray-500">感谢您的预订，我们已收到您的信息</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100"
          >
            <div className="flex items-center justify-between pb-6 border-b border-gray-100 mb-6">
              <h2 className="text-lg font-bold text-gray-900">预订详情</h2>
              <span className="text-xs text-gray-400">订单号: {booking.id}</span>
            </div>

            <div className="space-y-4 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">客房</span>
                <span className="font-semibold text-gray-900">{booking.roomName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">入住日期</span>
                <span className="text-gray-900">{booking.checkIn}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">离店日期</span>
                <span className="text-gray-900">{booking.checkOut}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">入住人数</span>
                <span className="text-gray-900">{booking.guests}人</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">联系人</span>
                <span className="text-gray-900">{booking.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">手机号</span>
                <span className="text-gray-900">{booking.phone}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">邮箱</span>
                <span className="text-gray-900">{booking.email}</span>
              </div>

              <div className="pt-4 mt-4 border-t border-gray-100 flex justify-between">
                <span className="text-gray-500 font-medium">总金额</span>
                <span className="text-xl font-bold text-orange-500">¥{booking.totalPrice}</span>
              </div>
            </div>
          </motion.div>

          <div className="flex flex-col sm:flex-row gap-4 mt-8 justify-center">
            <Link
              to="/"
              className="flex items-center justify-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-full text-sm font-semibold hover:bg-orange-500 transition-all duration-300"
            >
              <Home size={16} />
              返回首页
            </Link>
            <Link
              to="/rooms"
              className="flex items-center justify-center gap-2 px-6 py-3 border border-gray-300 text-gray-700 rounded-full text-sm font-semibold hover:border-gray-900 hover:text-gray-900 transition-all"
            >
              浏览更多客房
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}