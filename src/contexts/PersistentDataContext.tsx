import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface UserVoteData {
  walletAddress: string;
  votedProposals: string[];
  totalVotes: number;
  coins: number;
  achievements: string[];
}

interface PersistentDataContextType {
  userVoteData: UserVoteData | null;
  updateUserVoteData: (data: Partial<UserVoteData>) => void;
  addVote: (proposalId: string) => void;
  addCoins: (amount: number) => void;
  addAchievement: (achievementId: string) => void;
}

const PersistentDataContext = createContext<PersistentDataContextType | undefined>(undefined);

export const PersistentDataProvider = ({ children }: { children: ReactNode }) => {
  const [userVoteData, setUserVoteData] = useState<UserVoteData | null>(null);

  useEffect(() => {
    // Load persistent data from localStorage
    const savedData = localStorage.getItem('userVoteData');
    if (savedData) {
      try {
        setUserVoteData(JSON.parse(savedData));
      } catch (error) {
        console.error('Error loading persistent data:', error);
        // Initialize with default data if parsing fails
        setUserVoteData({
          walletAddress: '',
          votedProposals: [],
          totalVotes: 0,
          coins: 0,
          achievements: [],
        });
      }
    } else {
      // Initialize with default data if no saved data
      setUserVoteData({
        walletAddress: '',
        votedProposals: [],
        totalVotes: 0,
        coins: 0,
        achievements: [],
      });
    }
  }, []);

  useEffect(() => {
    // Save data to localStorage whenever it changes
    if (userVoteData) {
      localStorage.setItem('userVoteData', JSON.stringify(userVoteData));
    }
  }, [userVoteData]);

  const updateUserVoteData = (data: Partial<UserVoteData>) => {
    setUserVoteData(prev => {
      if (!prev) {
        return {
          walletAddress: '',
          votedProposals: [],
          totalVotes: 0,
          coins: 0,
          achievements: [],
          ...data,
        };
      }
      return { ...prev, ...data };
    });
  };

  // Sync wallet address when it changes
  useEffect(() => {
    const currentWalletAddress = localStorage.getItem('walletAddress');
    if (currentWalletAddress && userVoteData && userVoteData.walletAddress !== currentWalletAddress) {
      updateUserVoteData({ walletAddress: currentWalletAddress });
    }
  }, [userVoteData]);

  const addVote = (proposalId: string) => {
    setUserVoteData(prev => {
      if (!prev) return null;
      
      const newVotedProposals = [...prev.votedProposals];
      if (!newVotedProposals.includes(proposalId)) {
        newVotedProposals.push(proposalId);
      }

      return {
        ...prev,
        votedProposals: newVotedProposals,
        totalVotes: prev.totalVotes + 1,
        coins: prev.coins + 10, // Award 10 coins per vote
      };
    });
  };

  const addCoins = (amount: number) => {
    setUserVoteData(prev => {
      if (!prev) return null;
      return {
        ...prev,
        coins: prev.coins + amount,
      };
    });
  };

  const addAchievement = (achievementId: string) => {
    setUserVoteData(prev => {
      if (!prev) return null;
      
      const newAchievements = [...prev.achievements];
      if (!newAchievements.includes(achievementId)) {
        newAchievements.push(achievementId);
      }

      return {
        ...prev,
        achievements: newAchievements,
      };
    });
  };

  return (
    <PersistentDataContext.Provider value={{
      userVoteData,
      updateUserVoteData,
      addVote,
      addCoins,
      addAchievement,
    }}>
      {children}
    </PersistentDataContext.Provider>
  );
};

export const usePersistentData = () => {
  const context = useContext(PersistentDataContext);
  if (!context) {
    throw new Error('usePersistentData must be used within PersistentDataProvider');
  }
  return context;
};
