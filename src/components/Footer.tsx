import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-400">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <img src="/images/logo-icon.jpg" alt="篮界民宿" className="w-9 h-9 rounded-full object-cover" />
              <span className="text-white text-xl font-bold tracking-wide">北京篮界民宿</span>
            </Link>
            <p className="text-sm leading-relaxed">
              篮球文化 × 京味生活。<br />
              在胡同深处，找到属于你的篮球之家。
            </p>
          </div>

          <div>
            <h4 className="text-white text-sm font-semibold mb-6 tracking-wide">快速导航</h4>
            <div className="space-y-3 text-sm">
              <Link to="/" className="block hover:text-orange-400 transition-colors">首页</Link>
              <Link to="/rooms" className="block hover:text-orange-400 transition-colors">客房浏览</Link>
            </div>
          </div>

          <div>
            <h4 className="text-white text-sm font-semibold mb-6 tracking-wide">房型分类</h4>
            <div className="space-y-3 text-sm">
              <Link to="/rooms" className="block hover:text-orange-400 transition-colors">篮球主题房</Link>
              <Link to="/rooms" className="block hover:text-orange-400 transition-colors">胡同经典房</Link>
              <Link to="/rooms" className="block hover:text-orange-400 transition-colors">庭院景观房</Link>
            </div>
          </div>

          <div>
            <h4 className="text-white text-sm font-semibold mb-6 tracking-wide">联系我们</h4>
            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin size={16} className="text-orange-500 mt-0.5 shrink-0" />
                <span>北京市东城区南锣鼓巷篮界胡同88号</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={16} className="text-orange-500 shrink-0" />
                <span>010-8888-6666</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={16} className="text-orange-500 shrink-0" />
                <span>hello@lanjie.com</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock size={16} className="text-orange-500 shrink-0" />
                <span>入住 14:00 / 退房 12:00</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <span>&copy; 2026 北京篮界民宿. All rights reserved.</span>
          <div className="flex gap-6">
            <span className="hover:text-orange-400 cursor-pointer transition-colors">隐私政策</span>
            <span className="hover:text-orange-400 cursor-pointer transition-colors">服务条款</span>
          </div>
        </div>
      </div>
    </footer>
  );
}