import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface ProposalComment {
  id: string;
  author: string;
  content: string;
  createdAt: string;
  likes: number;
  replies?: ProposalComment[];
}

export interface Proposal {
  id: string;
  title: string;
  description: string;
  requestedAmount: string;
  votesFor: number;
  votesAgainst: number;
  totalVotes: number;
  endDate: string;
  status: 'active' | 'passed' | 'rejected' | 'pending';
  proposer: string;
  votedBy?: string[]; // Track who voted
  category: 'events' | 'sustainability' | 'hackathons' | 'club-activities' | 'infrastructure' | 'academic';
  tags?: string[];
  createdAt: string;
  comments?: ProposalComment[];
  requiresApproval?: boolean; // For large fund requests
  approvalLevel?: 'committee' | 'dean' | 'admin';
}

interface ProposalsContextType {
  proposals: Proposal[];
  treasuryFunds: number;
  addProposal: (proposal: Omit<Proposal, 'id' | 'votesFor' | 'votesAgainst' | 'totalVotes' | 'votedBy'>) => void;
  voteFor: (proposalId: string, walletAddress: string, userRole: string) => boolean;
  voteAgainst: (proposalId: string, walletAddress: string, userRole: string) => boolean;
  hasVoted: (proposalId: string, walletAddress: string, userRole: string) => boolean;
  executeProposal: (proposalId: string) => boolean;
  rejectProposal: (proposalId: string) => boolean;
  addComment: (proposalId: string, author: string, content: string) => void;
  likeComment: (proposalId: string, commentId: string) => void;
  addReply: (proposalId: string, commentId: string, author: string, content: string) => void;
}

const ProposalsContext = createContext<ProposalsContextType | undefined>(undefined);

const initialProposals: Proposal[] = [
  {
    id: '1',
    title: 'Annual Tech Hackathon 2025',
    description: 'Fund a 48-hour hackathon with prizes, mentorship, and resources for 200+ students.',
    requestedAmount: '15,000 XLM',
    votesFor: 342,
    votesAgainst: 89,
    totalVotes: 431,
    endDate: 'Mar 15, 2025',
    status: 'active',
    proposer: 'Tech Committee',
    votedBy: [],
    category: 'hackathons',
    tags: ['technology', 'competition', 'prizes'],
    createdAt: '2025-01-15',
    comments: [
      {
        id: '1',
        author: 'GABC123...',
        content: 'This hackathon sounds amazing! I love the idea of having mentorship sessions.',
        createdAt: '2025-01-16',
        likes: 12,
        replies: [
          {
            id: '1-1',
            author: 'GDEF456...',
            content: 'Agreed! The mentorship aspect will be really valuable for beginners.',
            createdAt: '2025-01-16',
            likes: 5,
          }
        ]
      },
      {
        id: '2',
        author: 'GGHI789...',
        content: 'What kind of prizes are we talking about? Cash prizes or tech equipment?',
        createdAt: '2025-01-17',
        likes: 8,
      }
    ],
    requiresApproval: false,
  },
  {
    id: '2',
    title: 'Sustainability Initiative',
    description: 'Install solar panels and implement recycling programs across campus facilities.',
    requestedAmount: '25,000 XLM',
    votesFor: 287,
    votesAgainst: 134,
    totalVotes: 421,
    endDate: 'Mar 18, 2025',
    status: 'active',
    proposer: 'Green Campus Committee',
    votedBy: [],
    category: 'sustainability',
    tags: ['environment', 'solar', 'recycling'],
    createdAt: '2025-01-18',
    comments: [],
    requiresApproval: true,
    approvalLevel: 'dean',
  },
  {
    id: '3',
    title: 'Student Wellness Program',
    description: 'Launch mental health support services, fitness classes, and wellness workshops.',
    requestedAmount: '10,000 XLM',
    votesFor: 456,
    votesAgainst: 67,
    totalVotes: 523,
    endDate: 'Mar 20, 2025',
    status: 'active',
    proposer: 'Student Affairs',
    votedBy: [],
    category: 'infrastructure',
    tags: ['health', 'wellness', 'mental-health'],
    createdAt: '2025-01-20',
    comments: [],
    requiresApproval: false,
  },
  {
    id: '4',
    title: 'Career Development Workshop Series',
    description: 'Host monthly workshops covering resume building, interview skills, and networking.',
    requestedAmount: '5,000 XLM',
    votesFor: 198,
    votesAgainst: 145,
    totalVotes: 343,
    endDate: 'Mar 22, 2025',
    status: 'active',
    proposer: 'Career Services',
    votedBy: [],
    category: 'academic',
    tags: ['career', 'workshops', 'networking'],
    createdAt: '2025-01-22',
    comments: [],
    requiresApproval: false,
  },
  {
    id: '5',
    title: 'Library Technology Upgrade',
    description: 'Upgrade library computers, add study pods, and implement digital resource management.',
    requestedAmount: '12,000 XLM',
    votesFor: 456,
    votesAgainst: 89,
    totalVotes: 545,
    endDate: 'Feb 28, 2025',
    status: 'passed',
    proposer: 'Library Committee',
    votedBy: ['GABC123...', 'GDEF456...', 'GGHI789...'],
    category: 'infrastructure',
    tags: ['library', 'technology', 'study-spaces'],
    createdAt: '2025-01-28',
    comments: [],
    requiresApproval: false,
  },
  {
    id: '6',
    title: 'Student Health Center Expansion',
    description: 'Expand mental health services and add new wellness programs for students.',
    requestedAmount: '18,000 XLM',
    votesFor: 523,
    votesAgainst: 67,
    totalVotes: 590,
    endDate: 'Feb 25, 2025',
    status: 'passed',
    proposer: 'Health Services',
    votedBy: ['GABC123...', 'GDEF456...', 'GGHI789...', 'GJKL012...'],
    category: 'infrastructure',
    tags: ['health', 'mental-health', 'wellness'],
    createdAt: '2025-01-25',
    comments: [],
    requiresApproval: false,
  },
  {
    id: '7',
    title: 'Campus Sports Equipment',
    description: 'Purchase new sports equipment for the gym and outdoor facilities.',
    requestedAmount: '8,000 XLM',
    votesFor: 234,
    votesAgainst: 156,
    totalVotes: 390,
    endDate: 'Feb 20, 2025',
    status: 'rejected',
    proposer: 'Athletics Department',
    votedBy: ['GABC123...', 'GDEF456...'],
    category: 'club-activities',
    tags: ['sports', 'equipment', 'fitness'],
    createdAt: '2025-01-20',
    comments: [],
    requiresApproval: false,
  },
];

export const ProposalsProvider = ({ children }: { children: ReactNode }) => {
  // Initialize state with localStorage data or fallback to initial data
  const [proposals, setProposals] = useState<Proposal[]>(() => {
    const savedProposals = localStorage.getItem('proposals');
    if (savedProposals) {
      try {
        return JSON.parse(savedProposals);
      } catch (error) {
        console.error('Error loading proposals from localStorage:', error);
        return initialProposals;
      }
    }
    return initialProposals;
  });

  const [treasuryFunds, setTreasuryFunds] = useState<number>(() => {
    const savedTreasuryFunds = localStorage.getItem('treasuryFunds');
    if (savedTreasuryFunds) {
      try {
        return JSON.parse(savedTreasuryFunds);
      } catch (error) {
        console.error('Error loading treasury funds from localStorage:', error);
        return 125000;
      }
    }
    return 125000;
  });

  // Save proposals to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('proposals', JSON.stringify(proposals));
  }, [proposals]);

  // Save treasury funds to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('treasuryFunds', JSON.stringify(treasuryFunds));
  }, [treasuryFunds]);

  const addProposal = (proposalData: Omit<Proposal, 'id' | 'votesFor' | 'votesAgainst' | 'totalVotes' | 'votedBy'>) => {
    const requestedAmount = parseInt(proposalData.requestedAmount.replace(/[^\d]/g, ''));
    const requiresApproval = requestedAmount > 20000; // Require approval for amounts > 20k XLM
    
    const newProposal: Proposal = {
      ...proposalData,
      id: Date.now().toString(),
      votesFor: 0,
      votesAgainst: 0,
      totalVotes: 0,
      votedBy: [],
      createdAt: new Date().toISOString().split('T')[0],
      comments: [],
      requiresApproval,
      approvalLevel: requiresApproval ? 'dean' : 'committee',
    };
    
    console.log('Adding new proposal:', newProposal);
    setProposals(prev => {
      const updatedProposals = [newProposal, ...prev];
      console.log('Updated proposals array:', updatedProposals);
      return updatedProposals;
    });
  };

  const hasVoted = (proposalId: string, walletAddress: string, userRole: string): boolean => {
    const proposal = proposals.find(p => p.id === proposalId);
    if (!proposal) return false;
    
    // Committee members can vote multiple times (for testing)
    if (userRole === 'committee') {
      return false; // Always allow committee to vote
    }
    
    // Students can only vote once
    return proposal.votedBy?.includes(walletAddress) || false;
  };

  const voteFor = (proposalId: string, walletAddress: string, userRole: string): boolean => {
    if (hasVoted(proposalId, walletAddress, userRole)) {
      return false;
    }

    setProposals(prev => prev.map(proposal => {
      if (proposal.id === proposalId) {
        const newVotedBy = [...(proposal.votedBy || [])];
        
        // Always add to votedBy for tracking (committee can vote multiple times but still tracked)
        if (!newVotedBy.includes(walletAddress)) {
          newVotedBy.push(walletAddress);
        }
        
        return {
          ...proposal,
          votesFor: proposal.votesFor + 1,
          totalVotes: proposal.totalVotes + 1,
          votedBy: newVotedBy,
        };
      }
      return proposal;
    }));
    return true;
  };

  const voteAgainst = (proposalId: string, walletAddress: string, userRole: string): boolean => {
    if (hasVoted(proposalId, walletAddress, userRole)) {
      return false;
    }

    setProposals(prev => prev.map(proposal => {
      if (proposal.id === proposalId) {
        const newVotedBy = [...(proposal.votedBy || [])];
        
        // Always add to votedBy for tracking (committee can vote multiple times but still tracked)
        if (!newVotedBy.includes(walletAddress)) {
          newVotedBy.push(walletAddress);
        }
        
        return {
          ...proposal,
          votesAgainst: proposal.votesAgainst + 1,
          totalVotes: proposal.totalVotes + 1,
          votedBy: newVotedBy,
        };
      }
      return proposal;
    }));
    return true;
  };

  const executeProposal = (proposalId: string): boolean => {
    const proposal = proposals.find(p => p.id === proposalId);
    if (!proposal || proposal.status !== 'active') {
      return false;
    }

    // Extract amount from requestedAmount string (e.g., "15,000 XLM" -> 15000)
    const requestedAmount = parseInt(proposal.requestedAmount.replace(/[^\d]/g, ''));
    
    // Proper passing criteria:
    // 1. Must have at least 10 votes (minimum participation)
    // 2. Must have more than 60% support (higher threshold)
    // 3. Must have sufficient treasury funds
    const votePercentage = proposal.totalVotes > 0 
      ? Math.round((proposal.votesFor / proposal.totalVotes) * 100) 
      : 0;

    const hasMinimumVotes = proposal.totalVotes >= 10;
    const hasMajoritySupport = votePercentage > 60;
    const hasSufficientFunds = treasuryFunds >= requestedAmount;
    
    const passed = hasMinimumVotes && hasMajoritySupport && hasSufficientFunds;
    
    if (passed) {
      // Allocate funds
      setTreasuryFunds(prev => prev - requestedAmount);
      
      // Update proposal status
      setProposals(prev => prev.map(p => 
        p.id === proposalId 
          ? { ...p, status: 'passed' as const }
          : p
      ));
      
      return true;
    } else {
      // Reject proposal
      setProposals(prev => prev.map(p => 
        p.id === proposalId 
          ? { ...p, status: 'rejected' as const }
          : p
      ));
      
      return true;
    }
  };

  const rejectProposal = (proposalId: string): boolean => {
    const proposal = proposals.find(p => p.id === proposalId);
    if (!proposal || proposal.status !== 'active') {
      return false;
    }

    // Reject proposal
    setProposals(prev => prev.map(p => 
      p.id === proposalId 
        ? { ...p, status: 'rejected' as const }
        : p
    ));
    
    return true;
  };

  const addComment = (proposalId: string, author: string, content: string) => {
    const newComment: ProposalComment = {
      id: Date.now().toString(),
      author,
      content,
      createdAt: new Date().toISOString(),
      likes: 0,
    };

    setProposals(prev => prev.map(proposal => {
      if (proposal.id === proposalId) {
        return {
          ...proposal,
          comments: [...(proposal.comments || []), newComment],
        };
      }
      return proposal;
    }));
  };

  const likeComment = (proposalId: string, commentId: string) => {
    setProposals(prev => prev.map(proposal => {
      if (proposal.id === proposalId) {
        const updatedComments = proposal.comments?.map(comment => {
          if (comment.id === commentId) {
            return { ...comment, likes: comment.likes + 1 };
          }
          return comment;
        });
        return { ...proposal, comments: updatedComments };
      }
      return proposal;
    }));
  };

  const addReply = (proposalId: string, commentId: string, author: string, content: string) => {
    const newReply: ProposalComment = {
      id: Date.now().toString(),
      author,
      content,
      createdAt: new Date().toISOString(),
      likes: 0,
    };

    setProposals(prev => prev.map(proposal => {
      if (proposal.id === proposalId) {
        const updatedComments = proposal.comments?.map(comment => {
          if (comment.id === commentId) {
            return {
              ...comment,
              replies: [...(comment.replies || []), newReply],
            };
          }
          return comment;
        });
        return { ...proposal, comments: updatedComments };
      }
      return proposal;
    }));
  };

  return (
    <ProposalsContext.Provider value={{ 
      proposals, 
      treasuryFunds, 
      addProposal, 
      voteFor, 
      voteAgainst, 
      hasVoted, 
      executeProposal,
      rejectProposal,
      addComment,
      likeComment,
      addReply
    }}>
      {children}
    </ProposalsContext.Provider>
  );
};

export const useProposals = () => {
  const context = useContext(ProposalsContext);
  if (!context) {
    throw new Error('useProposals must be used within ProposalsProvider');
  }
  return context;
};
