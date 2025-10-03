import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { InstagramProposalCard } from './InstagramProposalCard';
import { RecentActivity } from './RecentActivity';
import { Leaderboard } from './Leaderboard';
import { RealTimeAnalytics } from './RealTimeAnalytics';
import { Store } from './Store';
import { ProposalFilters, FilterOptions } from './ProposalFilters';
import { useProposals } from '@/contexts/ProposalsContext';
import { useWallet } from '@/contexts/WalletContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { Vote, Clock, CheckCircle, Users, DollarSign, TrendingUp, BarChart3, MessageCircle, ShoppingBag } from 'lucide-react';

export const StudentDashboardTabs = () => {
  const { t } = useLanguage();
  const { proposals, addComment, likeComment, addReply } = useProposals();
  const { walletAddress } = useWallet();
  const [activeTab, setActiveTab] = useState('overview');
  const [filters, setFilters] = useState<FilterOptions>({
    category: 'all',
    status: 'all',
    searchTerm: '',
    tags: [],
    sortBy: 'newest',
  });

  // Filter and sort proposals
  const filteredProposals = proposals.filter(proposal => {
    if (filters.category !== 'all' && proposal.category !== filters.category) return false;
    if (filters.status !== 'all' && proposal.status !== filters.status) return false;
    if (filters.searchTerm && !proposal.title.toLowerCase().includes(filters.searchTerm.toLowerCase()) && 
        !proposal.description.toLowerCase().includes(filters.searchTerm.toLowerCase())) return false;
    if (filters.tags.length > 0 && !filters.tags.some(tag => proposal.tags?.includes(tag))) return false;
    return true;
  }).sort((a, b) => {
    switch (filters.sortBy) {
      case 'newest':
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      case 'oldest':
        return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      case 'most_voted':
        return b.totalVotes - a.totalVotes;
      case 'least_voted':
        return a.totalVotes - b.totalVotes;
      case 'highest_amount':
        return parseInt(b.requestedAmount.replace(/[^\d]/g, '')) - parseInt(a.requestedAmount.replace(/[^\d]/g, ''));
      case 'lowest_amount':
        return parseInt(a.requestedAmount.replace(/[^\d]/g, '')) - parseInt(b.requestedAmount.replace(/[^\d]/g, ''));
      default:
        return 0;
    }
  });

  const activeProposals = proposals.filter(p => p.status === 'active');
  const votedProposals = proposals.filter(p => 
    walletAddress && p.votedBy?.includes(walletAddress)
  );
  const passedProposals = proposals.filter(p => p.status === 'passed');
  const userVotedPassedProposals = passedProposals.filter(p =>
    walletAddress && p.votedBy?.includes(walletAddress)
  );

  // Get all available tags
  const availableTags = Array.from(new Set(proposals.flatMap(p => p.tags || [])));

  const stats = [
    {
      key: 'activeProposals',
      value: activeProposals.length.toString(),
      icon: Vote,
      change: 'Currently open',
      changeType: 'neutral' as const,
    },
    {
      key: 'totalVotes',
      value: proposals.reduce((sum, p) => sum + p.totalVotes, 0).toLocaleString(),
      icon: Users,
      change: 'Across all proposals',
      changeType: 'neutral' as const,
    },
    {
      key: 'votedProposals',
      value: votedProposals.length.toString(),
      icon: CheckCircle,
      change: 'Your votes',
      changeType: 'positive' as const,
    },
    {
      key: 'fundsAllocated',
      value: `${passedProposals.reduce((sum, p) => sum + parseInt(p.requestedAmount.replace(/[^\d]/g, '')), 0).toLocaleString()} XLM`,
      icon: DollarSign,
      change: 'Total passed',
      changeType: 'positive' as const,
    },
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold tracking-tight">{t('dashboard.title')}</h2>

      {/* Overview Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.key} className="overflow-hidden">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <p className="text-sm font-medium text-muted-foreground">
                      {t(`dashboard.${stat.key}`)}
                    </p>
                    <p className="mt-2 text-3xl font-bold tracking-tight">{stat.value}</p>
                    <p
                      className={`mt-1 text-sm ${
                        stat.changeType === 'positive'
                          ? 'text-accent'
                          : 'text-muted-foreground'
                      }`}
                    >
                      {stat.change}
                    </p>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Tabbed Interface */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview" className="flex items-center gap-2">
            <Vote className="h-4 w-4" />
            {t('student.overview')}
          </TabsTrigger>
          <TabsTrigger value="proposals" className="flex items-center gap-2">
            <MessageCircle className="h-4 w-4" />
            {t('student.proposals')}
          </TabsTrigger>
          <TabsTrigger value="analytics" className="flex items-center gap-2">
            <BarChart3 className="h-4 w-4" />
            {t('student.analytics')}
          </TabsTrigger>
          <TabsTrigger value="store" className="flex items-center gap-2">
            <ShoppingBag className="h-4 w-4" />
            {t('student.store')}
          </TabsTrigger>
          <TabsTrigger value="community" className="flex items-center gap-2">
            <Users className="h-4 w-4" />
            {t('student.community')}
          </TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          {/* Voting History */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5" />
                Your Voting History ({votedProposals.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {votedProposals.length > 0 ? (
                  votedProposals.map((proposal) => {
                    const votePercentage = proposal.totalVotes > 0
                      ? Math.round((proposal.votesFor / proposal.totalVotes) * 100)
                      : 0;

                    return (
                      <div key={proposal.id} className="border rounded-lg p-4">
                        <div className="flex items-center justify-between">
                          <h3 className="font-semibold">{proposal.title}</h3>
                          <Badge variant={proposal.status === 'passed' ? 'success' : proposal.status === 'rejected' ? 'destructive' : 'default'}>
                            {t(`proposals.status.${proposal.status}`)}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">{proposal.description}</p>
                        <div className="mt-3 space-y-2">
                          <Progress value={votePercentage} className="h-2" />
                          <div className="flex justify-between text-xs text-muted-foreground">
                            <span>{t('vote.for')}: {proposal.votesFor}</span>
                            <span>{votePercentage}%</span>
                            <span>{t('vote.against')}: {proposal.votesAgainst}</span>
                          </div>
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <p className="text-muted-foreground">You haven't voted on any proposals yet.</p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Fund Allocation Impact */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <DollarSign className="h-5 w-5" />
                Your Impact on Fund Allocation ({userVotedPassedProposals.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {userVotedPassedProposals.length > 0 ? (
                  <>
                    <div className="p-4 bg-accent/10 rounded-lg border border-accent/20">
                      <div className="flex items-center gap-2 text-accent mb-2">
                        <TrendingUp className="h-5 w-5" />
                        <span className="font-semibold">Funds You Helped Allocate</span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        You voted on {userVotedPassedProposals.length} proposals that passed and received funding.
                      </p>
                    </div>

                    <div className="space-y-3">
                      {userVotedPassedProposals.map((proposal) => {
                        const votePercentage = proposal.totalVotes > 0
                          ? Math.round((proposal.votesFor / proposal.totalVotes) * 100)
                          : 0;

                        return (
                          <div key={proposal.id} className="border rounded-lg p-4 space-y-3">
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <h3 className="font-semibold text-lg">{proposal.title}</h3>
                                <p className="text-sm text-muted-foreground mt-1">{proposal.description}</p>
                              </div>
                              <div className="flex items-center gap-2">
                                <span className="text-sm font-semibold text-accent">{proposal.requestedAmount}</span>
                                <span className="text-xs text-muted-foreground">allocated</span>
                              </div>
                            </div>

                            <div className="space-y-2">
                              <Progress value={votePercentage} className="h-2" />
                              <div className="flex justify-between text-xs text-muted-foreground">
                                <span>{t('vote.for')}: {proposal.votesFor}</span>
                                <span>{votePercentage}% support</span>
                                <span>{t('vote.against')}: {proposal.votesAgainst}</span>
                              </div>
                            </div>

                            <div className="flex items-center gap-2 text-sm text-accent">
                              <CheckCircle className="h-4 w-4" />
                              <span>Your vote contributed to this successful allocation</span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </>
                ) : (
                  <div className="text-center py-8">
                    <DollarSign className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">No Fund Allocations Yet</h3>
                    <p className="text-muted-foreground">
                      Vote on proposals to help decide how campus funds are allocated.
                      Your votes will be tracked here once proposals pass.
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <RecentActivity />
        </TabsContent>

        {/* Proposals Tab */}
        <TabsContent value="proposals" className="space-y-6">
          {/* Filters */}
          <ProposalFilters 
            filters={filters}
            onFiltersChange={setFilters}
            availableTags={availableTags}
          />

          {/* Instagram-style Proposal Grid */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProposals.map((proposal) => (
              <InstagramProposalCard key={proposal.id} proposal={proposal} />
            ))}
          </div>

          {filteredProposals.length === 0 && (
            <div className="text-center py-12">
              <MessageCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">{t('student.noProposalsFound')}</h3>
              <p className="text-muted-foreground">
                {t('student.tryAdjustingFilters')}
              </p>
            </div>
          )}
        </TabsContent>

        {/* Analytics Tab */}
        <TabsContent value="analytics" className="space-y-6">
          <RealTimeAnalytics />
        </TabsContent>

        {/* Store Tab */}
        <TabsContent value="store" className="space-y-6">
          <Store />
        </TabsContent>

        {/* Community Tab */}
        <TabsContent value="community" className="space-y-6">
          <Leaderboard />
          
          {/* Voting Guide */}
          <Card>
            <CardHeader>
              <CardTitle>{t('student.howToVote')}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary font-semibold text-sm">
                    1
                  </div>
                  <div>
                    <h4 className="font-semibold">Review the Proposal</h4>
                    <p className="text-sm text-muted-foreground">
                      Read the proposal details, funding amount, and deadline carefully.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary font-semibold text-sm">
                    2
                  </div>
                  <div>
                    <h4 className="font-semibold">Make Your Decision</h4>
                    <p className="text-sm text-muted-foreground">
                      {t('student.voteForIfSupport')}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary font-semibold text-sm">
                    3
                  </div>
                  <div>
                    <h4 className="font-semibold">Submit Your Vote</h4>
                    <p className="text-sm text-muted-foreground">
                      Your vote is recorded on the blockchain and cannot be changed.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};
