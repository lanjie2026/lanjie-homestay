export interface Room {
  id: string;
  name: string;
  category: '大床房' | '标准间' | '主题房' | '宿舍房';
  price: number;
  area: string;
  capacity: number;
  bedType: string;
  floor: string;
  images: string[];
  description: string;
  amenities: string[];
  featured: boolean;
}

export interface Booking {
  id: string;
  roomId: string;
  roomName: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  name: string;
  phone: string;
  email: string;
  totalPrice: number;
  createdAt: string;
}

export interface Review {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  content: string;
  date: string;
}