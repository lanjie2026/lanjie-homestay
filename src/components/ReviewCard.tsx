import { Star, Quote } from 'lucide-react';
import { Review } from '../types';
import { motion } from 'framer-motion';

interface ReviewCardProps {
  review: Review;
  index?: number;
}

export default function ReviewCard({ review, index = 0 }: ReviewCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
    >
      <Quote size={32} className="text-orange-200 mb-4" />
      <p className="text-gray-600 leading-relaxed mb-6 text-sm line-clamp-4">
        {review.content}
      </p>
      <div className="flex items-center gap-1 mb-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            size={14}
            className={i < review.rating ? 'fill-orange-400 text-orange-400' : 'text-gray-200'}
          />
        ))}
      </div>
      <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
        <img
          src={review.avatar}
          alt={review.name}
          className="w-10 h-10 rounded-full object-cover"
        />
        <div>
          <div className="text-sm font-semibold text-gray-900">{review.name}</div>
          <div className="text-xs text-gray-400">{review.date}</div>
        </div>
      </div>
    </motion.div>
  );
}