import { createContext, useContext, useState, ReactNode } from 'react';

export interface Reward {
  id: string;
  type: 'vote' | 'proposal' | 'comment' | 'achievement';
  amount: number;
  description: string;
  timestamp: string;
  proposalId?: string;
}

export interface UserRewards {
  walletAddress: string;
  totalPoints: number;
  rewards: Reward[];
  achievements: Achievement[];
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  points: number;
  unlockedAt?: string;
  requirement: {
    type: 'votes' | 'proposals' | 'comments' | 'points';
    count: number;
  };
}

const initialAchievements: Achievement[] = [
  {
    id: 'first_vote',
    title: 'First Vote',
    description: 'Cast your first vote',
    icon: '🗳️',
    points: 10,
    requirement: { type: 'votes', count: 1 },
  },
  {
    id: 'active_voter',
    title: 'Active Voter',
    description: 'Cast 10 votes',
    icon: '🏆',
    points: 50,
    requirement: { type: 'votes', count: 10 },
  },
  {
    id: 'super_voter',
    title: 'Super Voter',
    description: 'Cast 50 votes',
    icon: '👑',
    points: 200,
    requirement: { type: 'votes', count: 50 },
  },
  {
    id: 'community_voice',
    title: 'Community Voice',
    description: 'Make 5 comments',
    icon: '💬',
    points: 25,
    requirement: { type: 'comments', count: 5 },
  },
  {
    id: 'treasury_guardian',
    title: 'Treasury Guardian',
    description: 'Earn 1000 points',
    icon: '🛡️',
    points: 100,
    requirement: { type: 'points', count: 1000 },
  },
];

interface RewardsContextType {
  userRewards: UserRewards | null;
  achievements: Achievement[];
  addReward: (walletAddress: string, reward: Omit<Reward, 'id' | 'timestamp'>) => void;
  checkAchievements: (walletAddress: string) => void;
  getLeaderboard: () => Array<{ walletAddress: string; totalPoints: number; rank: number }>;
}

const RewardsContext = createContext<RewardsContextType | undefined>(undefined);

export const RewardsProvider = ({ children }: { children: ReactNode }) => {
  const [userRewards, setUserRewards] = useState<UserRewards | null>(null);
  const [achievements] = useState<Achievement[]>(initialAchievements);

  const addReward = (walletAddress: string, rewardData: Omit<Reward, 'id' | 'timestamp'>) => {
    const newReward: Reward = {
      ...rewardData,
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
    };

    setUserRewards(prev => {
      if (!prev || prev.walletAddress !== walletAddress) {
        return {
          walletAddress,
          totalPoints: newReward.amount,
          rewards: [newReward],
          achievements: [],
        };
      }

      return {
        ...prev,
        totalPoints: prev.totalPoints + newReward.amount,
        rewards: [newReward, ...prev.rewards],
      };
    });

    // Check for new achievements
    checkAchievements(walletAddress);
  };

  const checkAchievements = (walletAddress: string) => {
    if (!userRewards || userRewards.walletAddress !== walletAddress) return;

    const unlockedAchievements: Achievement[] = [];

    achievements.forEach(achievement => {
      const isAlreadyUnlocked = userRewards.achievements.some(a => a.id === achievement.id);
      if (isAlreadyUnlocked) return;

      let shouldUnlock = false;

      switch (achievement.requirement.type) {
        case 'votes':
          const voteCount = userRewards.rewards.filter(r => r.type === 'vote').length;
          shouldUnlock = voteCount >= achievement.requirement.count;
          break;
        case 'comments':
          const commentCount = userRewards.rewards.filter(r => r.type === 'comment').length;
          shouldUnlock = commentCount >= achievement.requirement.count;
          break;
        case 'points':
          shouldUnlock = userRewards.totalPoints >= achievement.requirement.count;
          break;
      }

      if (shouldUnlock) {
        unlockedAchievements.push({
          ...achievement,
          unlockedAt: new Date().toISOString(),
        });
      }
    });

    if (unlockedAchievements.length > 0) {
      setUserRewards(prev => {
        if (!prev) return prev;
        return {
          ...prev,
          achievements: [...prev.achievements, ...unlockedAchievements],
          totalPoints: prev.totalPoints + unlockedAchievements.reduce((sum, a) => sum + a.points, 0),
        };
      });
    }
  };

  const getLeaderboard = () => {
    // Mock leaderboard data - in a real app, this would come from a backend
    const mockUsers = [
      { walletAddress: 'GABC123...', totalPoints: 1250 },
      { walletAddress: 'GDEF456...', totalPoints: 980 },
      { walletAddress: 'GGHI789...', totalPoints: 750 },
      { walletAddress: 'GJKL012...', totalPoints: 620 },
      { walletAddress: 'GMNO345...', totalPoints: 450 },
    ];

    return mockUsers.map((user, index) => ({
      ...user,
      rank: index + 1,
    }));
  };

  return (
    <RewardsContext.Provider value={{
      userRewards,
      achievements,
      addReward,
      checkAchievements,
      getLeaderboard,
    }}>
      {children}
    </RewardsContext.Provider>
  );
};

export const useRewards = () => {
  const context = useContext(RewardsContext);
  if (!context) {
    throw new Error('useRewards must be used within RewardsProvider');
  }
  return context;
};
