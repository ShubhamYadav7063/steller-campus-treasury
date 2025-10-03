import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { useProposals } from '@/contexts/ProposalsContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { Eye, DollarSign, FileText, Users, TrendingUp, Calendar, BarChart3 } from 'lucide-react';

export const ObserverDashboard = () => {
  const { t } = useLanguage();
  const { proposals } = useProposals();

  const activeProposals = proposals.filter(p => p.status === 'active');
  const passedProposals = proposals.filter(p => p.status === 'passed');
  const rejectedProposals = proposals.filter(p => p.status === 'rejected');
  const totalAllocated = passedProposals.reduce((sum, p) => {
    const amount = parseInt(p.requestedAmount.replace(/[^\d]/g, ''));
    return sum + amount;
  }, 0);

  const stats = [
    {
      key: 'totalFunds',
      value: '125,000 XLM',
      icon: DollarSign,
      change: `${totalAllocated.toLocaleString()} XLM allocated`,
      changeType: 'neutral' as const,
    },
    {
      key: 'activeProposals',
      value: activeProposals.length.toString(),
      icon: FileText,
      change: `${activeProposals.length} active`,
      changeType: 'neutral' as const,
    },
    {
      key: 'totalVotes',
      value: proposals.reduce((sum, p) => sum + p.totalVotes, 0).toString(),
      icon: Users,
      change: 'Total votes cast',
      changeType: 'neutral' as const,
    },
    {
      key: 'participationRate',
      value: '67%',
      icon: TrendingUp,
      change: 'Campus participation',
      changeType: 'positive' as const,
    },
  ];

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight">Observer Dashboard</h1>
        <p className="text-muted-foreground mt-2">
          View proposals and fund allocation history (read-only access)
        </p>
      </div>

      {/* Stats */}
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

      {/* All Proposals Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5" />
            All Proposals Overview
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {proposals.map((proposal) => {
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
                    <Badge variant={proposal.status === 'passed' ? 'success' : 
                                   proposal.status === 'rejected' ? 'destructive' : 'default'}>
                      {t(`proposals.status.${proposal.status}`)}
                    </Badge>
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <DollarSign className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground">Amount:</span>
                      <span className="font-medium">{proposal.requestedAmount}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground">Ended:</span>
                      <span className="font-medium">{proposal.endDate}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground">Votes:</span>
                      <span className="font-medium">{proposal.totalVotes}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <TrendingUp className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground">Support:</span>
                      <span className="font-medium">{votePercentage}%</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Progress value={votePercentage} className="h-2" />
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>{t('vote.for')}: {proposal.votesFor}</span>
                      <span>{t('vote.against')}: {proposal.votesAgainst}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Fund Allocation History */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="h-5 w-5" />
            Fund Allocation History
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {passedProposals.map((proposal) => (
              <div key={proposal.id} className="flex items-center justify-between p-3 bg-accent/10 rounded-lg">
                <div className="flex-1">
                  <h4 className="font-semibold">{proposal.title}</h4>
                  <p className="text-sm text-muted-foreground">Proposed by {proposal.proposer}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-accent">{proposal.requestedAmount}</p>
                  <p className="text-xs text-muted-foreground">Allocated</p>
                </div>
              </div>
            ))}
            <div className="border-t pt-4">
              <div className="flex items-center justify-between">
                <span className="font-semibold">Total Allocated</span>
                <span className="font-bold text-lg text-accent">{totalAllocated.toLocaleString()} XLM</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Transparency Notice */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Eye className="h-5 w-5" />
            Transparency Notice
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground">
              As an observer, you have read-only access to all treasury activities. This ensures complete transparency in campus governance.
            </p>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <div className="h-2 w-2 bg-accent rounded-full"></div>
                <span>All votes are recorded on the Stellar blockchain</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <div className="h-2 w-2 bg-accent rounded-full"></div>
                <span>Fund allocations are automatically executed</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <div className="h-2 w-2 bg-accent rounded-full"></div>
                <span>Proposal history is permanently stored</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

