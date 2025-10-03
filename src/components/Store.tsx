import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useStore, StoreItem } from '@/contexts/StoreContext';
import { usePersistentData } from '@/contexts/PersistentDataContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { ShoppingBag, Gift, Zap, Coins, Star } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

export const Store = () => {
  const { storeItems, purchaseItem } = useStore();
  const { userVoteData } = usePersistentData();
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'merchandise' | 'coupon' | 'digital'>('all');

  const userCoins = userVoteData?.coins || 0;

  const filteredItems = selectedCategory === 'all' 
    ? storeItems 
    : storeItems.filter(item => item.category === selectedCategory);

  const handlePurchase = (item: StoreItem) => {
    if (userCoins < item.price) {
      toast({
        title: t('store.insufficientCoins'),
        description: `${t('store.youNeedMoreCoins')} ${item.price - userCoins}`,
        variant: "destructive",
      });
      return;
    }

    const success = purchaseItem(item.id, userCoins);
    if (success) {
      toast({
        title: `${t('store.purchaseSuccessful')} 🎉`,
        description: `${t('store.youvePurchased')} ${item.name} ${t('store.forCoins')} ${item.price}`,
      });
    } else {
      toast({
        title: t('store.purchaseFailed'),
        description: t('store.unableToCompletePurchase'),
        variant: "destructive",
      });
    }
  };

  const StoreItemCard = ({ item }: { item: StoreItem }) => (
    <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 bg-white dark:bg-gray-900">
      <div className="aspect-square bg-gradient-to-br from-purple-100 to-pink-100 dark:from-purple-900 dark:to-pink-900 flex items-center justify-center">
        <div className="text-6xl">
          {item.category === 'merchandise' && '👕'}
          {item.category === 'coupon' && '🎫'}
          {item.category === 'digital' && '💎'}
        </div>
      </div>
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-semibold dark:text-white">{item.name}</h3>
          <Badge variant="outline" className="text-xs">
            {item.category}
          </Badge>
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">
          {item.description}
        </p>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1 text-yellow-600 dark:text-yellow-400">
            <Coins className="h-4 w-4" />
            <span className="font-semibold">{item.price}</span>
            <span className="text-xs">Stellar Coins</span>
          </div>
          <Button
            onClick={() => handlePurchase(item)}
            disabled={userCoins < item.price || item.stock <= 0}
            size="sm"
            className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
          >
            {item.stock <= 0 ? 'Out of Stock' : 'Buy'}
          </Button>
        </div>
        {item.discount && (
          <div className="mt-2 text-xs text-green-600 dark:text-green-400">
            {item.discount}% discount
          </div>
        )}
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight dark:text-white">{t('store.title')}</h2>
          <p className="text-muted-foreground">{t('store.subtitle')}</p>
        </div>
        <div className="flex items-center gap-2 bg-gradient-to-r from-yellow-400 to-yellow-600 text-white px-4 py-2 rounded-lg">
          <Coins className="h-5 w-5" />
          <span className="font-bold text-lg">{userCoins}</span>
          <span className="text-sm">{t('store.stellarCoins')}</span>
        </div>
      </div>

      <Tabs value={selectedCategory} onValueChange={(value) => setSelectedCategory(value as any)}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="all" className="flex items-center gap-2">
            <Star className="h-4 w-4" />
            All Items
          </TabsTrigger>
          <TabsTrigger value="merchandise" className="flex items-center gap-2">
            <ShoppingBag className="h-4 w-4" />
            Merchandise
          </TabsTrigger>
          <TabsTrigger value="coupon" className="flex items-center gap-2">
            <Gift className="h-4 w-4" />
            Coupons
          </TabsTrigger>
          <TabsTrigger value="digital" className="flex items-center gap-2">
            <Zap className="h-4 w-4" />
            Digital
          </TabsTrigger>
        </TabsList>

        <TabsContent value={selectedCategory} className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredItems.map((item) => (
              <StoreItemCard key={item.id} item={item} />
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* How to Earn Coins */}
      <Card className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900 dark:to-pink-900">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 dark:text-white">
            <Coins className="h-5 w-5 text-yellow-600" />
            How to Earn Coins
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="text-center">
              <div className="text-2xl mb-2">🗳️</div>
              <h4 className="font-semibold dark:text-white">Vote on Proposals</h4>
              <p className="text-sm text-muted-foreground">Earn 10 Stellar Coins per vote</p>
            </div>
            <div className="text-center">
              <div className="text-2xl mb-2">💬</div>
              <h4 className="font-semibold dark:text-white">Comment & Discuss</h4>
              <p className="text-sm text-muted-foreground">Earn 5 Stellar Coins per comment</p>
            </div>
            <div className="text-center">
              <div className="text-2xl mb-2">🏆</div>
              <h4 className="font-semibold dark:text-white">Achievements</h4>
              <p className="text-sm text-muted-foreground">Bonus Stellar Coins for milestones</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
