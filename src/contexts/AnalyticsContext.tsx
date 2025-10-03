import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useProposals } from './ProposalsContext';

export interface AnalyticsData {
  totalProposals: number;
  activeProposals: number;
  passedProposals: number;
  rejectedProposals: number;
  totalVotes: number;
  totalFundsAllocated: number;
  categoryDistribution: Record<string, number>;
  fundAllocationByCategory: Record<string, number>;
  votingTrend: Array<{ date: string; votes: number }>;
  participationRate: number;
  averageVotesPerProposal: number;
  topProposals: Array<{
    id: string;
    title: string;
    votes: number;
    category: string;
  }>;
}

interface AnalyticsContextType {
  analyticsData: AnalyticsData;
  isLoading: boolean;
  refreshAnalytics: () => void;
}

const AnalyticsContext = createContext<AnalyticsContextType | undefined>(undefined);

export const AnalyticsProvider = ({ children }: { children: ReactNode }) => {
  const { proposals } = useProposals();
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData>({
    totalProposals: 0,
    activeProposals: 0,
    passedProposals: 0,
    rejectedProposals: 0,
    totalVotes: 0,
    totalFundsAllocated: 0,
    categoryDistribution: {},
    fundAllocationByCategory: {},
    votingTrend: [],
    participationRate: 0,
    averageVotesPerProposal: 0,
    topProposals: [],
  });
  const [isLoading, setIsLoading] = useState(false);

  const calculateAnalytics = () => {
    setIsLoading(true);
    
    // Simulate real-time calculation delay
    setTimeout(() => {
      const totalProposals = proposals.length;
      const activeProposals = proposals.filter(p => p.status === 'active').length;
      const passedProposals = proposals.filter(p => p.status === 'passed').length;
      const rejectedProposals = proposals.filter(p => p.status === 'rejected').length;
      const totalVotes = proposals.reduce((sum, p) => sum + p.totalVotes, 0);
      const totalFundsAllocated = proposals
        .filter(p => p.status === 'passed')
        .reduce((sum, p) => sum + parseInt(p.requestedAmount.replace(/[^\d]/g, '')), 0);

      // Category distribution
      const categoryDistribution = proposals.reduce((acc, proposal) => {
        const category = proposal.category;
        acc[category] = (acc[category] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);

      // Fund allocation by category
      const fundAllocationByCategory = proposals
        .filter(p => p.status === 'passed')
        .reduce((acc, proposal) => {
          const category = proposal.category;
          const amount = parseInt(proposal.requestedAmount.replace(/[^\d]/g, ''));
          acc[category] = (acc[category] || 0) + amount;
          return acc;
        }, {} as Record<string, number>);

      // Voting trend (last 30 days simulation)
      const votingTrend = Array.from({ length: 30 }, (_, i) => {
        const date = new Date();
        date.setDate(date.getDate() - (29 - i));
        return {
          date: date.toISOString().split('T')[0],
          votes: Math.floor(Math.random() * 50) + 10, // Simulated data
        };
      });

      // Participation rate (simulated)
      const participationRate = Math.min(95, Math.max(60, 75 + Math.random() * 20));

      // Average votes per proposal
      const averageVotesPerProposal = totalProposals > 0 ? totalVotes / totalProposals : 0;

      // Top proposals
      const topProposals = proposals
        .sort((a, b) => b.totalVotes - a.totalVotes)
        .slice(0, 5)
        .map(p => ({
          id: p.id,
          title: p.title,
          votes: p.totalVotes,
          category: p.category,
        }));

      setAnalyticsData({
        totalProposals,
        activeProposals,
        passedProposals,
        rejectedProposals,
        totalVotes,
        totalFundsAllocated,
        categoryDistribution,
        fundAllocationByCategory,
        votingTrend,
        participationRate,
        averageVotesPerProposal,
        topProposals,
      });

      setIsLoading(false);
    }, 500); // Simulate calculation delay
  };

  // Update analytics when proposals change
  useEffect(() => {
    calculateAnalytics();
  }, [proposals]);

  // Auto-refresh every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      calculateAnalytics();
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const refreshAnalytics = () => {
    calculateAnalytics();
  };

  return (
    <AnalyticsContext.Provider value={{
      analyticsData,
      isLoading,
      refreshAnalytics,
    }}>
      {children}
    </AnalyticsContext.Provider>
  );
};

export const useAnalytics = () => {
  const context = useContext(AnalyticsContext);
  if (!context) {
    throw new Error('useAnalytics must be used within AnalyticsProvider');
  }
  return context;
};
