import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { useLanguage } from '@/contexts/LanguageContext';
import { useWallet } from '@/contexts/WalletContext';
import { useProposals, Proposal } from '@/contexts/ProposalsContext';
import { Calendar, DollarSign, Users, CheckCircle, Eye, TrendingUp } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

interface ProposalCardProps {
  proposal: Proposal;
}

export const ProposalCard = ({ proposal }: ProposalCardProps) => {
  const { t } = useLanguage();
  const { isConnected, walletAddress, role } = useWallet();
  const { voteFor, voteAgainst, hasVoted } = useProposals();
  
  const votePercentage = proposal.totalVotes > 0 
    ? Math.round((proposal.votesFor / proposal.totalVotes) * 100) 
    : 0;

  const userHasVoted = walletAddress ? hasVoted(proposal.id, walletAddress, role || '') : false;
  const isVotingActive = proposal.status === 'active';
  const isProposalEnded = proposal.status === 'passed' || proposal.status === 'rejected';

  const handleVoteFor = () => {
    if (!isConnected || !walletAddress) {
      toast({
        title: "Wallet Not Connected",
        description: "Please connect your wallet to vote",
        variant: "destructive",
      });
      return;
    }

    if (role === 'observer') {
      toast({
        title: "Access Denied",
        description: "Observers cannot vote on proposals",
        variant: "destructive",
      });
      return;
    }

    const success = voteFor(proposal.id, walletAddress, role || '');
    if (success) {
      toast({
        title: "Vote Recorded",
        description: `Voted FOR: ${proposal.title}`,
      });
    } else {
      toast({
        title: "Already Voted",
        description: "You have already voted on this proposal",
        variant: "destructive",
      });
    }
  };

  const handleVoteAgainst = () => {
    if (!isConnected || !walletAddress) {
      toast({
        title: "Wallet Not Connected",
        description: "Please connect your wallet to vote",
        variant: "destructive",
      });
      return;
    }

    if (role === 'observer') {
      toast({
        title: "Access Denied",
        description: "Observers cannot vote on proposals",
        variant: "destructive",
      });
      return;
    }

    const success = voteAgainst(proposal.id, walletAddress, role || '');
    if (success) {
      toast({
        title: "Vote Recorded",
        description: `Voted AGAINST: ${proposal.title}`,
      });
    } else {
      toast({
        title: "Already Voted",
        description: "You have already voted on this proposal",
        variant: "destructive",
      });
    }
  };


  const getStatusVariant = (status: Proposal['status']) => {
    switch (status) {
      case 'active':
        return 'default';
      case 'passed':
        return 'success';
      case 'rejected':
        return 'destructive';
      default:
        return 'secondary';
    }
  };

  return (
    <Card className="overflow-hidden">
      <CardHeader>
        <div className="flex items-start justify-between">
          <CardTitle className="text-xl">{proposal.title}</CardTitle>
          <Badge variant={getStatusVariant(proposal.status)}>
            {t(`proposals.status.${proposal.status}`)}
          </Badge>
        </div>
        <p className="text-sm text-muted-foreground mt-2">{proposal.description}</p>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <DollarSign className="h-4 w-4" />
            <span>{t('proposals.requestedAmount')}</span>
          </div>
          <span className="font-semibold text-primary">{proposal.requestedAmount}</span>
        </div>

        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Calendar className="h-4 w-4" />
            <span>{t('proposals.votingEnds')}</span>
          </div>
          <span className="font-medium">{proposal.endDate}</span>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground">{t('vote.totalVotes')}</span>
            </div>
            <span className="font-medium">{proposal.totalVotes}</span>
          </div>
          
          <Progress value={votePercentage} className="h-2" />
          
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>{t('vote.for')}: {proposal.votesFor}</span>
            <span>{votePercentage}%</span>
            <span>{t('vote.against')}: {proposal.votesAgainst}</span>
          </div>
        </div>

        {proposal.status === 'passed' && (
          <div className="mt-4 p-3 bg-accent/10 rounded-lg border border-accent/20">
            <div className="flex items-center gap-2 text-sm text-accent">
              <TrendingUp className="h-4 w-4" />
              <span className="font-semibold">Funds Allocated</span>
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {proposal.requestedAmount} has been allocated to this proposal
            </p>
          </div>
        )}
      </CardContent>

      {userHasVoted && (
        <CardContent className="pt-0">
          <div className="flex items-center gap-2 text-sm text-primary">
            <CheckCircle className="h-4 w-4" />
            <span>You have voted on this proposal</span>
          </div>
        </CardContent>
      )}

      <CardFooter className="flex gap-2">
        {isVotingActive && role !== 'observer' ? (
          <>
            <Button 
              variant="default" 
              className="flex-1" 
              onClick={handleVoteFor}
              disabled={!isConnected || (role === 'student' && userHasVoted)}
            >
              {t('vote.for')}
              {role === 'committee' && <span className="ml-1 text-xs">(Testing)</span>}
            </Button>
            <Button 
              variant="outline" 
              className="flex-1" 
              onClick={handleVoteAgainst}
              disabled={!isConnected || (role === 'student' && userHasVoted)}
            >
              {t('vote.against')}
              {role === 'committee' && <span className="ml-1 text-xs">(Testing)</span>}
            </Button>
          </>
        ) : (
          <div className="flex-1 text-center">
            <Badge variant={getStatusVariant(proposal.status)} className="text-sm">
              {proposal.status === 'passed' ? '✅ PASSED' : 
               proposal.status === 'rejected' ? '❌ REJECTED' : 
               '⏳ PENDING'}
            </Badge>
          </div>
        )}
      </CardFooter>
    </Card>
  );
};
