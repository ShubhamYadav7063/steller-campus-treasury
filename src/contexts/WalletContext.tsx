import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { FreighterApi } from '@stellar/freighter-api';

export type UserRole = 'committee' | 'student' | 'observer' | null;

interface WalletContextType {
  isConnected: boolean;
  walletAddress: string | null;
  role: UserRole;
  connectWallet: (role: UserRole) => Promise<void>;
  disconnectWallet: () => void;
}

const WalletContext = createContext<WalletContextType | undefined>(undefined);

export const WalletProvider = ({ children }: { children: ReactNode }) => {
  const [isConnected, setIsConnected] = useState(false);
  const [walletAddress, setWalletAddress] = useState<string | null>(null);
  const [role, setRole] = useState<UserRole>(null);

  useEffect(() => {
    // Load wallet data from localStorage
    const savedWalletAddress = localStorage.getItem('walletAddress');
    const savedRole = localStorage.getItem('userRole') as UserRole;
    
    if (savedWalletAddress && savedRole) {
      setWalletAddress(savedWalletAddress);
      setRole(savedRole);
      setIsConnected(true);
    }
  }, []);

  const generateMockAddress = () => {
    return 'G' + Math.random().toString(36).substring(2, 15).toUpperCase() + 
           Math.random().toString(36).substring(2, 15).toUpperCase();
  };

  const connectWallet = async (selectedRole: UserRole) => {
    try {
      // Check if Freighter is available
      if (typeof window !== 'undefined' && window.freighterApi) {
        const freighter = window.freighterApi as FreighterApi;
        
        // Check if Freighter is installed
        const isInstalled = await freighter.isConnected();
        if (!isInstalled) {
          throw new Error('Freighter wallet not installed');
        }

        // Request connection
        const publicKey = await freighter.getPublicKey();
        if (!publicKey) {
          throw new Error('Failed to get public key');
        }

        setWalletAddress(publicKey);
        setRole(selectedRole);
        setIsConnected(true);
        
        // Save to localStorage
        localStorage.setItem('walletAddress', publicKey);
        localStorage.setItem('userRole', selectedRole);
      } else {
        // Fallback to mock for development
        await new Promise(resolve => setTimeout(resolve, 1000));
        const mockAddress = generateMockAddress();
        setWalletAddress(mockAddress);
        setRole(selectedRole);
        setIsConnected(true);
        
        // Save to localStorage
        localStorage.setItem('walletAddress', mockAddress);
        localStorage.setItem('userRole', selectedRole);
      }
    } catch (error) {
      console.error('Wallet connection failed:', error);
      throw error;
    }
  };

  const disconnectWallet = () => {
    setWalletAddress(null);
    setRole(null);
    setIsConnected(false);
    
    // Clear localStorage
    localStorage.removeItem('walletAddress');
    localStorage.removeItem('userRole');
  };

  return (
    <WalletContext.Provider value={{ isConnected, walletAddress, role, connectWallet, disconnectWallet }}>
      {children}
    </WalletContext.Provider>
  );
};

export const useWallet = () => {
  const context = useContext(WalletContext);
  if (!context) {
    throw new Error('useWallet must be used within WalletProvider');
  }
  return context;
};
