import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { formatDistanceToNow } from 'date-fns';
import { CreateProposalDialog } from './CreateProposalDialog';
import { RealTimeAnalytics } from './RealTimeAnalytics';
import { ProposalComments } from './ProposalComments';
import { useProposals } from '@/contexts/ProposalsContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { Plus, DollarSign, FileText, Users, TrendingUp, Calendar, CheckCircle, X, BarChart3, MessageCircle, Activity } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export const CommitteeDashboard = () => {
  const { t } = useLanguage();
  const { proposals, treasuryFunds, executeProposal, rejectProposal } = useProposals();
  const [showCreateDialog, setShowCreateDialog] = useState(false);
  const [activeTab, setActiveTab] = useState('management');

  const activeProposals = proposals.filter(p => p.status === 'active');
  const passedProposals = proposals.filter(p => p.status === 'passed');
  const totalRequestedAmount = proposals.reduce((sum, p) => {
    const amount = parseInt(p.requestedAmount.replace(/[^\d]/g, ''));
    return sum + amount;
  }, 0);

  const stats = [
    {
      key: 'totalFunds',
      value: `${treasuryFunds.toLocaleString()} XLM`,
      icon: DollarSign,
      change: 'Available',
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
      change: '+23%',
      changeType: 'positive' as const,
    },
    {
      key: 'participationRate',
      value: '67%',
      icon: TrendingUp,
      change: '+5%',
      changeType: 'positive' as const,
    },
  ];

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Committee Dashboard</h1>
          <p className="text-muted-foreground mt-2">
            Manage proposals and monitor treasury funds
          </p>
        </div>
        <Button variant="gradient" onClick={() => setShowCreateDialog(true)}>
          <Plus className="h-4 w-4" />
          Create Proposal
        </Button>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="management" className="flex items-center gap-2">
            <FileText className="h-4 w-4" />
            {t('committee.proposalManagement')}
          </TabsTrigger>
          <TabsTrigger value="analytics" className="flex items-center gap-2">
            <BarChart3 className="h-4 w-4" />
            {t('committee.analytics')}
          </TabsTrigger>
          <TabsTrigger value="activity" className="flex items-center gap-2">
            <Activity className="h-4 w-4" />
            {t('committee.recentActivity')}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="management" className="space-y-8">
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

      {/* Active Proposals */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Active Proposals ({activeProposals.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {activeProposals.map((proposal) => {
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
                    <Badge variant="default">{t(`proposals.status.${proposal.status}`)}</Badge>
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <DollarSign className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground">Amount:</span>
                      <span className="font-medium">{proposal.requestedAmount}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground">Ends:</span>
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

                  <div className="flex justify-end gap-2 mt-4">
                    <Button 
                      variant="destructive" 
                      size="sm"
                      onClick={() => {
                        const success = rejectProposal(proposal.id);
                        if (success) {
                                  toast({
                                    title: t('committee.proposalRejected'),
                                    description: `${t('committee.proposalRejected')} "${proposal.title}"`,
                                  });
                        } else {
                          toast({
                            title: t('committee.rejectionFailed'),
                            description: t('committee.unableToRejectProposal'),
                            variant: "destructive",
                          });
                        }
                      }}
                      disabled={proposal.totalVotes === 0}
                    >
                      <X className="h-4 w-4 mr-2" />
                      Reject
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => {
                        const success = executeProposal(proposal.id);
                        if (success) {
                                  toast({
                                    title: t('committee.proposalExecuted'),
                                    description: `${t('committee.proposalExecuted')} "${proposal.title}"`,
                                  });
                        } else {
                          toast({
                            title: t('committee.executionFailed'),
                            description: t('committee.unableToExecuteProposal'),
                            variant: "destructive",
                          });
                        }
                      }}
                      disabled={proposal.totalVotes === 0}
                    >
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Execute Proposal
                    </Button>
                  </div>
                  
                  {/* Comments Section */}
                  {proposal.comments && proposal.comments.length > 0 && (
                    <div className="mt-4 pt-4 border-t">
                      <ProposalComments 
                        proposalId={proposal.id} 
                        comments={proposal.comments} 
                        isCommittee={true}
                        compact={true}
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
              <div className="h-2 w-2 bg-accent rounded-full"></div>
              <div className="flex-1">
                <p className="text-sm font-medium">New proposal created</p>
                <p className="text-xs text-muted-foreground">Annual Tech Hackathon 2025</p>
              </div>
              <span className="text-xs text-muted-foreground">2 hours ago</span>
            </div>
            <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
              <div className="h-2 w-2 bg-primary rounded-full"></div>
              <div className="flex-1">
                <p className="text-sm font-medium">Proposal passed</p>
                <p className="text-xs text-muted-foreground">Sustainability Initiative</p>
              </div>
              <span className="text-xs text-muted-foreground">1 day ago</span>
            </div>
            <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
              <div className="h-2 w-2 bg-destructive rounded-full"></div>
              <div className="flex-1">
                <p className="text-sm font-medium">Proposal rejected</p>
                <p className="text-xs text-muted-foreground">Campus Parking Expansion</p>
              </div>
              <span className="text-xs text-muted-foreground">3 days ago</span>
            </div>
          </div>
        </CardContent>
      </Card>

        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <RealTimeAnalytics />
        </TabsContent>

        <TabsContent value="activity" className="space-y-6">
          {/* Real-time Activity Feed */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5" />
                {t('committee.liveUpdates')}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Voting Activity */}
                <div className="space-y-3">
                  <h4 className="font-semibold flex items-center gap-2">
                    <Users className="h-4 w-4" />
                    {t('committee.votingActivity')}
                  </h4>
                  {proposals.filter(p => p.status === 'active').map((proposal) => (
                    <div key={proposal.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                      <div className="flex-1">
                        <p className="font-medium">{proposal.title}</p>
                        <p className="text-sm text-muted-foreground">
                          {proposal.totalVotes} votes • {Math.round((proposal.votesFor / Math.max(proposal.totalVotes, 1)) * 100)}% support
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Progress value={(proposal.votesFor / Math.max(proposal.totalVotes, 1)) * 100} className="w-20 h-2" />
                        <span className="text-sm font-medium">{proposal.votesFor}/{proposal.totalVotes}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Comment Activity */}
                <div className="space-y-3">
                  <h4 className="font-semibold flex items-center gap-2">
                    <MessageCircle className="h-4 w-4" />
                    {t('committee.commentActivity')}
                  </h4>
                  {proposals.filter(p => p.comments && p.comments.length > 0).map((proposal) => (
                    <div key={proposal.id} className="p-3 bg-muted/50 rounded-lg">
                      <p className="font-medium mb-2">{proposal.title}</p>
                      <div className="space-y-2">
                        {proposal.comments?.slice(0, 2).map((comment) => (
                          <div key={comment.id} className="flex items-start gap-2 text-sm">
                            <Avatar className="h-6 w-6">
                              <AvatarFallback className="text-xs">
                                {comment.author.substring(0, 2).toUpperCase()}
                              </AvatarFallback>
                            </Avatar>
                            <div className="flex-1">
                              <span className="font-medium">{comment.author}</span>
                              <span className="text-muted-foreground ml-2">
                                {formatDistanceToNow(new Date(comment.createdAt), { addSuffix: true })}
                              </span>
                              <p className="text-muted-foreground mt-1">{comment.content}</p>
                            </div>
                          </div>
                        ))}
                        {proposal.comments && proposal.comments.length > 2 && (
                          <p className="text-xs text-muted-foreground">
                            +{proposal.comments.length - 2} more comments
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <CreateProposalDialog open={showCreateDialog} onOpenChange={setShowCreateDialog} />
    </div>
  );
};

