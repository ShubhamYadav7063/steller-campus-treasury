import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { useWallet } from '@/contexts/WalletContext';
import { CreateProposalDialog } from '@/components/CreateProposalDialog';
import { Plus, BarChart3 } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import heroBanner from '@/assets/hero-banner.jpg';

export const Hero = () => {
  const { t } = useLanguage();
  const { isConnected, role } = useWallet();
  const [showCreateDialog, setShowCreateDialog] = useState(false);

  const handleCreateProposal = () => {
    if (!isConnected) {
      toast({
        title: t('hero.walletNotConnected'),
        description: t('hero.pleaseConnectWalletFirst'),
        variant: "destructive",
      });
      return;
    }

    if (role !== 'committee') {
      toast({
        title: t('hero.accessDenied'),
        description: t('hero.onlyCommitteeCanCreate'),
        variant: "destructive",
      });
      return;
    }

    setShowCreateDialog(true);
  };

  const handleViewAll = () => {
    document.querySelector('#proposals')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative overflow-hidden rounded-2xl border bg-card">
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `url(${heroBanner})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <div className="gradient-hero absolute inset-0 opacity-90" />
      
      <div className="relative z-10 px-8 py-12 md:py-16">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-4xl font-bold tracking-tight md:text-5xl">
            {t('dashboard.title')}
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Transparent, democratic treasury management powered by Stellar blockchain
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button variant="gradient" size="lg" onClick={handleCreateProposal}>
              <Plus className="h-5 w-5" />
              {t('proposals.createNew')}
            </Button>
            <Button variant="outline" size="lg" onClick={handleViewAll}>
              <BarChart3 className="h-5 w-5" />
              {t('action.viewAll')}
            </Button>
          </div>
        </div>
      </div>
      
      <CreateProposalDialog open={showCreateDialog} onOpenChange={setShowCreateDialog} />
    </div>
  );
};
