import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Progress } from '@/components/ui/progress';
import { Textarea } from '@/components/ui/textarea';
import { ProposalComments } from './ProposalComments';
import { useLanguage } from '@/contexts/LanguageContext';
import { useWallet } from '@/contexts/WalletContext';
import { useProposals, Proposal } from '@/contexts/ProposalsContext';
import { usePersistentData } from '@/contexts/PersistentDataContext';
import { 
  Heart, 
  MessageCircle, 
  Share2, 
  Calendar, 
  DollarSign, 
  Users,
  CheckCircle,
  XCircle,
  Clock,
  Send
} from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { toast } from '@/hooks/use-toast';

interface InstagramProposalCardProps {
  proposal: Proposal;
}

export const InstagramProposalCard = ({ proposal }: InstagramProposalCardProps) => {
  const { t } = useLanguage();
  const { isConnected, walletAddress, role } = useWallet();
  const { voteFor, voteAgainst, hasVoted, addComment } = useProposals();
  const { userVoteData, addVote, addCoins, updateUserVoteData } = usePersistentData();
  
  const [isLiked, setIsLiked] = useState(false);
  const [showComments, setShowComments] = useState(false);
  const [voteAnimation, setVoteAnimation] = useState<'for' | 'against' | null>(null);
  const [newComment, setNewComment] = useState('');

  const votePercentage = proposal.totalVotes > 0
    ? Math.round((proposal.votesFor / proposal.totalVotes) * 100)
    : 0;

  const userHasVoted = walletAddress ? hasVoted(proposal.id, walletAddress, role || '') : false;
  const isVotingActive = proposal.status === 'active';
  const userCoins = userVoteData?.coins || 0;

  const handleVote = async (voteType: 'for' | 'against') => {
    if (!isConnected || !walletAddress) {
      toast({
        title: t('proposals.walletNotConnected'),
        description: t('proposals.pleaseConnectWallet'),
        variant: "destructive",
      });
      return;
    }

    if (role === 'observer') {
      toast({
        title: t('proposals.accessDenied'),
        description: t('proposals.observersCannotVote'),
        variant: "destructive",
      });
      return;
    }

    if (userHasVoted && role === 'student') {
      toast({
        title: t('proposals.alreadyVoted'),
        description: t('proposals.youHaveAlreadyVoted'),
        variant: "destructive",
      });
      return;
    }

    setVoteAnimation(voteType);
    
    // Add animation delay
    setTimeout(() => {
      const success = voteType === 'for' 
        ? voteFor(proposal.id, walletAddress, role || '')
        : voteAgainst(proposal.id, walletAddress, role || '');

      if (success) {
        addVote(proposal.id);
        addCoins(10); // Award 10 coins for voting
        
        toast({
          title: `${t('proposals.voteRecorded')} 🎉`,
          description: `${voteType === 'for' ? t('proposals.votedFor') : t('proposals.votedAgainst')}: ${proposal.title}. ${t('proposals.youEarned10Coins')}`,
        });
      } else {
        toast({
          title: t('proposals.voteFailed'),
          description: t('proposals.unableToRecordVote'),
          variant: "destructive",
        });
      }
      
      setVoteAnimation(null);
    }, 500);
  };

  const handleLike = () => {
    setIsLiked(!isLiked);
  };

  const handleShare = async () => {
    const shareData = {
      title: proposal.title,
      text: proposal.description,
      url: `${window.location.origin}/proposal/${proposal.id}`,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        // Fallback: copy to clipboard
        await navigator.clipboard.writeText(shareData.url);
        toast({
          title: t('proposals.linkCopied'),
          description: t('proposals.proposalLinkCopied'),
        });
      }
    } catch (error) {
      console.error('Error sharing:', error);
    }
  };

  const handleCommentSubmit = () => {
    if (!newComment.trim()) return;
    
    if (!isConnected || !walletAddress) {
      toast({
        title: t('proposals.walletNotConnected'),
        description: t('proposals.pleaseConnectWalletToComment'),
        variant: "destructive",
      });
      return;
    }

    addComment(proposal.id, walletAddress, newComment.trim());
    addCoins(5); // Award 5 coins for commenting
    
    toast({
      title: `${t('proposals.commentAdded')} 💬`,
      description: t('proposals.yourCommentPosted'),
    });
    
    setNewComment('');
  };

  const getStatusIcon = () => {
    switch (proposal.status) {
      case 'passed':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'rejected':
        return <XCircle className="h-5 w-5 text-red-500" />;
      case 'active':
        return <Clock className="h-5 w-5 text-blue-500" />;
      default:
        return <Clock className="h-5 w-5 text-gray-500" />;
    }
  };

  const getStatusColor = () => {
    switch (proposal.status) {
      case 'passed':
        return 'bg-green-500';
      case 'rejected':
        return 'bg-red-500';
      case 'active':
        return 'bg-blue-500';
      default:
        return 'bg-gray-500';
    }
  };

  return (
    <Card className="w-full max-w-md mx-auto overflow-hidden bg-white dark:bg-gray-900 border-0 shadow-lg hover:shadow-xl transition-all duration-300">
      {/* Header */}
      <div className="flex items-center gap-3 p-4 pb-2">
        <Avatar className="h-8 w-8">
          <AvatarFallback className="bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs">
            {proposal.proposer.substring(0, 2).toUpperCase()}
          </AvatarFallback>
        </Avatar>
        <div>
          <p className="font-semibold text-sm dark:text-white">{proposal.proposer}</p>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            {formatDistanceToNow(new Date(proposal.createdAt), { addSuffix: true })}
          </p>
        </div>
      </div>

      {/* Content */}
      <CardContent className="p-4 pt-0">
        {/* Proposal Title */}
        <h3 className="font-semibold text-lg mb-2 dark:text-white">{proposal.title}</h3>
        
        {/* Proposal Description */}
        <p className="text-sm text-gray-600 dark:text-gray-300 mb-3 line-clamp-3">
          {proposal.description}
        </p>

        {/* Proposal Details */}
        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
            <DollarSign className="h-4 w-4" />
            <span>{proposal.requestedAmount}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
            <Calendar className="h-4 w-4" />
            <span>Ends {proposal.endDate}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
            <Users className="h-4 w-4" />
            <span>{proposal.totalVotes} votes</span>
          </div>
        </div>

        {/* Voting Progress */}
        {isVotingActive && (
          <div className="mb-4">
            <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mb-1">
              <span>Support: {votePercentage}%</span>
              <span>{proposal.votesFor} for • {proposal.votesAgainst} against</span>
            </div>
            <Progress value={votePercentage} className="h-2" />
          </div>
        )}

        {/* Status Badge */}
        <div className="flex items-center gap-2 mb-4">
          {getStatusIcon()}
          <Badge 
            variant="outline" 
            className={`${getStatusColor()} text-white border-0`}
          >
            {t(`proposals.status.${proposal.status}`)}
          </Badge>
        </div>

        {/* Voting Buttons */}
        {isVotingActive && role !== 'observer' && (
          <div className="flex gap-2 mb-4">
            <Button
              onClick={() => handleVote('for')}
              disabled={userHasVoted && role === 'student'}
              className={`flex-1 transition-all duration-200 ${
                voteAnimation === 'for' ? 'scale-110 bg-green-500' : ''
              }`}
              variant={userHasVoted && role === 'student' ? 'outline' : 'default'}
            >
              <CheckCircle className="h-4 w-4 mr-2" />
              {t('proposals.voteFor')}
            </Button>
            <Button
              onClick={() => handleVote('against')}
              disabled={userHasVoted && role === 'student'}
              className={`flex-1 transition-all duration-200 ${
                voteAnimation === 'against' ? 'scale-110 bg-red-500' : ''
              }`}
              variant={userHasVoted && role === 'student' ? 'outline' : 'destructive'}
            >
              <XCircle className="h-4 w-4 mr-2" />
              {t('proposals.voteAgainst')}
            </Button>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex items-center gap-4 pt-3 border-t dark:border-gray-700">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleLike}
            className={`p-2 transition-all duration-200 ${
              isLiked ? 'text-red-500 scale-110' : 'text-gray-500 hover:text-red-500'
            }`}
          >
            <Heart className={`h-5 w-5 ${isLiked ? 'fill-current' : ''}`} />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowComments(!showComments)}
            className="p-2 text-gray-500 hover:text-blue-500 transition-colors"
          >
            <MessageCircle className="h-5 w-5" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleShare}
            className="p-2 text-gray-500 hover:text-green-500 transition-colors"
          >
            <Share2 className="h-5 w-5" />
          </Button>
        </div>

        {/* Comments Section */}
        {showComments && (
          <div className="mt-4 pt-3 border-t dark:border-gray-700">
            <ProposalComments 
              proposalId={proposal.id} 
              comments={proposal.comments || []} 
              isCommittee={role === 'committee'}
              compact={true}
            />
          </div>
        )}
      </CardContent>
    </Card>
  );
};
