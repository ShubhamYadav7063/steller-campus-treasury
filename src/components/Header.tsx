import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useLanguage } from '@/contexts/LanguageContext';
import { useWallet } from '@/contexts/WalletContext';
import { ConnectWalletDialog } from '@/components/ConnectWalletDialog';
import { Notifications } from '@/components/Notifications';
import { useTheme } from '@/contexts/ThemeContext';
import { Wallet, Globe, Coins, LogOut, Sun, Moon } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

export const Header = () => {
  const { language, setLanguage, t } = useLanguage();
  const { isConnected, walletAddress, role, disconnectWallet } = useWallet();
  const { theme, toggleTheme } = useTheme();
  const [showConnectDialog, setShowConnectDialog] = useState(false);

  const handleConnectWallet = () => {
    setShowConnectDialog(true);
  };

  const handleDisconnect = () => {
    disconnectWallet();
    toast({
      title: "Wallet Disconnected",
      description: "You have been disconnected",
    });
  };

  const handleLanguageChange = (lang: 'en' | 'es') => {
    setLanguage(lang);
    toast({
      title: "Language Changed",
      description: `Switched to ${lang === 'en' ? 'English' : 'Español'}`,
    });
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-card/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg gradient-primary">
            <Coins className="h-6 w-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight">{t('header.title')}</h1>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm">
                <Globe className="h-4 w-4" />
                <span className="hidden sm:inline">{language === 'en' ? 'English' : 'Español'}</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="bg-popover">
              <DropdownMenuItem onClick={() => handleLanguageChange('en')} className="cursor-pointer">
                🇺🇸 English
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleLanguageChange('es')} className="cursor-pointer">
                🇪🇸 Español
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {isConnected && <Notifications />}

          <Button
            variant="outline"
            size="sm"
            onClick={toggleTheme}
            className="flex items-center gap-2"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </Button>
        </div>
      </div>
      
      <ConnectWalletDialog open={showConnectDialog} onOpenChange={setShowConnectDialog} />
    </header>
  );
};
