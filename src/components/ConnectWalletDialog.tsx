import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { useWallet, UserRole } from '@/contexts/WalletContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { Shield, Users, Eye, Loader2 } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

interface ConnectWalletDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const ConnectWalletDialog = ({ open, onOpenChange }: ConnectWalletDialogProps) => {
  const { connectWallet } = useWallet();
  const { t } = useLanguage();
  const [connecting, setConnecting] = useState(false);

  const handleConnect = async (role: UserRole) => {
    setConnecting(true);
    try {
      await connectWallet(role);
      toast({
        title: t('wallet.connected'),
        description: `Connected as ${role}`,
      });
      onOpenChange(false);
    } catch (error) {
        toast({
          title: t('connectWallet.connectionFailed'),
          description: t('connectWallet.pleaseTryAgain'),
          variant: "destructive",
        });
    } finally {
      setConnecting(false);
    }
  };

  const roles = [
    {
      role: 'committee' as UserRole,
      icon: Shield,
      title: 'Committee Member',
      description: 'Create and manage proposals',
      color: 'text-primary',
    },
    {
      role: 'student' as UserRole,
      icon: Users,
      title: 'Student',
      description: 'Vote on proposals',
      color: 'text-accent',
    },
    {
      role: 'observer' as UserRole,
      icon: Eye,
      title: 'Observer',
      description: 'View proposals (read-only)',
      color: 'text-muted-foreground',
    },
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl">{t('wallet.connect')}</DialogTitle>
          <DialogDescription>
            Select your role to connect to the treasury
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-3 py-4">
          {roles.map(({ role, icon: Icon, title, description, color }) => (
            <Button
              key={role}
              variant="outline"
              className="w-full justify-start h-auto py-4"
              onClick={() => handleConnect(role)}
              disabled={connecting}
            >
              <div className="flex items-center gap-4 w-full">
                <Icon className={`h-8 w-8 ${color}`} />
                <div className="text-left flex-1">
                  <div className="font-semibold">{title}</div>
                  <div className="text-sm text-muted-foreground">{description}</div>
                </div>
                {connecting && <Loader2 className="h-4 w-4 animate-spin" />}
              </div>
            </Button>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
};
