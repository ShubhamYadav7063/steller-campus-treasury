import { createContext, useContext, useState, ReactNode } from 'react';

export interface StoreItem {
  id: string;
  name: string;
  description: string;
  price: number; // in coins
  image: string;
  category: 'merchandise' | 'coupon' | 'digital';
  stock: number;
  discount?: number; // percentage discount for coupons
}

export interface Purchase {
  id: string;
  itemId: string;
  itemName: string;
  price: number;
  purchaseDate: string;
  status: 'pending' | 'completed' | 'cancelled';
}

interface StoreContextType {
  storeItems: StoreItem[];
  purchases: Purchase[];
  purchaseItem: (itemId: string, userCoins: number) => boolean;
  getUserPurchases: () => Purchase[];
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

const initialStoreItems: StoreItem[] = [
  {
    id: '1',
    name: 'Stellar Campus Hoodie',
    description: 'Premium quality hoodie with Stellar Campus logo',
    price: 500,
    image: '/store/hoodie.jpg',
    category: 'merchandise',
    stock: 50,
  },
  {
    id: '2',
    name: 'Campus Coffee Coupon',
    description: '20% off at campus coffee shop',
    price: 100,
    image: '/store/coffee-coupon.jpg',
    category: 'coupon',
    stock: 100,
    discount: 20,
  },
  {
    id: '3',
    name: 'Tech Store Gift Card',
    description: '$25 gift card for campus tech store',
    price: 300,
    image: '/store/gift-card.jpg',
    category: 'coupon',
    stock: 25,
  },
  {
    id: '4',
    name: 'Campus T-Shirt',
    description: 'Comfortable cotton t-shirt with campus design',
    price: 200,
    image: '/store/tshirt.jpg',
    category: 'merchandise',
    stock: 75,
  },
  {
    id: '5',
    name: 'Study Room Booking',
    description: 'Free study room booking for 2 hours',
    price: 150,
    image: '/store/study-room.jpg',
    category: 'digital',
    stock: 200,
  },
  {
    id: '6',
    name: 'Campus Mug',
    description: 'Ceramic mug with Stellar Campus branding',
    price: 80,
    image: '/store/mug.jpg',
    category: 'merchandise',
    stock: 100,
  },
  {
    id: '7',
    name: 'Parking Pass Discount',
    description: '50% off monthly parking pass',
    price: 400,
    image: '/store/parking.jpg',
    category: 'coupon',
    stock: 30,
    discount: 50,
  },
  {
    id: '8',
    name: 'Digital Badge',
    description: 'Exclusive voting participation badge',
    price: 50,
    image: '/store/badge.jpg',
    category: 'digital',
    stock: 1000,
  },
];

export const StoreProvider = ({ children }: { children: ReactNode }) => {
  const [storeItems] = useState<StoreItem[]>(initialStoreItems);
  const [purchases, setPurchases] = useState<Purchase[]>([]);

  const purchaseItem = (itemId: string, userCoins: number): boolean => {
    const item = storeItems.find(i => i.id === itemId);
    if (!item || item.stock <= 0 || userCoins < item.price) {
      return false;
    }

    const newPurchase: Purchase = {
      id: Date.now().toString(),
      itemId: item.id,
      itemName: item.name,
      price: item.price,
      purchaseDate: new Date().toISOString(),
      status: 'completed',
    };

    setPurchases(prev => [newPurchase, ...prev]);
    return true;
  };

  const getUserPurchases = (): Purchase[] => {
    return purchases;
  };

  return (
    <StoreContext.Provider value={{
      storeItems,
      purchases,
      purchaseItem,
      getUserPurchases,
    }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within StoreProvider');
  }
  return context;
};
