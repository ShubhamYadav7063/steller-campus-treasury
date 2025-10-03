import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { Dashboard } from '@/components/Dashboard';
import { useWallet } from '@/contexts/WalletContext';

const Index = () => {
  const { isConnected } = useWallet();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main>
        {!isConnected ? (
          <div className="container mx-auto px-4 py-8 space-y-8">
            <Hero />
            <Dashboard />
          </div>
        ) : (
          <Dashboard />
        )}
      </main>
    </div>
  );
};

export default Index;
