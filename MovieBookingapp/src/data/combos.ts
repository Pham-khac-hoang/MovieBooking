export interface ComboItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category?: 'Combo' | 'Bắp rang' | 'Nước uống';
  icon?: string;
}

export const COMBOS: ComboItem[] = [
  {
    id: 'cb_1',
    name: 'Combo Solo Đậm Vị',
    description: '1 Bắp ngọt lớn + 1 Coca-Cola tươi 22oz',
    price: 79000,
    category: 'Combo',
    icon: '🍿',
  },
  {
    id: 'cb_2',
    name: 'Combo Couple Lãng Mạn',
    description: '1 Bắp lớn (2 vị Phô mai / Caramel) + 2 Nước ngọt lớn',
    price: 119000,
    category: 'Combo',
    icon: '💑',
  },
  {
    id: 'cb_3',
    name: 'Combo Gia Đình Siêu To',
    description: '2 Bắp khổng lồ + 4 Nước ngọt + 1 Snack khoai tây',
    price: 199000,
    category: 'Combo',
    icon: '👨‍👩‍👧‍👦',
  },
  {
    id: 'cb_4',
    name: 'Bắp Rang Phô Mai Tan Chảy (L)',
    description: 'Bắp nổ giòn rụm phủ bột phô mai Cheddar đậm đà',
    price: 55000,
    category: 'Bắp rang',
    icon: '🧀',
  },
  {
    id: 'cb_5',
    name: 'Bắp Rang Caramel Hạnh Nhân (L)',
    description: 'Bắp rang phủ sốt đường thắng caramel thơm lừng',
    price: 59000,
    category: 'Bắp rang',
    icon: '🍯',
  },
  {
    id: 'cb_6',
    name: 'Coca-Cola Tươi Mát Lạnh (22oz)',
    description: 'Ly lớn kèm đá viên tinh khiết',
    price: 35000,
    category: 'Nước uống',
    icon: '🥤',
  },
  {
    id: 'cb_7',
    name: 'Trà Đào Cam Sả Nhiệt Đới',
    description: 'Trà đào thanh mát kèm miếng đào giòn',
    price: 45000,
    category: 'Nước uống',
    icon: '🍑',
  },
  {
    id: 'cb_8',
    name: 'Nước Suối Tinh Khiết Dasani (500ml)',
    description: 'Nước khoáng đóng chai ướp lạnh',
    price: 20000,
    category: 'Nước uống',
    icon: '💧',
  },
];