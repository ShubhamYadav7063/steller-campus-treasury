import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useProposals } from '@/contexts/ProposalsContext';
import { Activity, CheckCircle, XCircle, Plus, MessageCircle } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface ActivityItem {
  id: string;
  type: 'proposal_created' | 'proposal_passed' | 'proposal_rejected' | 'vote_cast' | 'comment_added';
  title: string;
  description: string;
  timestamp: string;
  proposalId?: string;
  proposalTitle?: string;
}

export const RecentActivity = () => {
  const { proposals } = useProposals();
  const [activities, setActivities] = useState<ActivityItem[]>([]);

  useEffect(() => {
    // Generate activities based on current proposals
    const newActivities: ActivityItem[] = [];

    proposals.forEach((proposal) => {
      // Proposal creation activity
      newActivities.push({
        id: `create-${proposal.id}`,
        type: 'proposal_created',
        title: 'New Proposal Created',
        description: `"${proposal.title}" by ${proposal.proposer}`,
        timestamp: proposal.createdAt,
        proposalId: proposal.id,
        proposalTitle: proposal.title,
      });

      // Voting activity
      if (proposal.totalVotes > 0) {
        newActivities.push({
          id: `vote-${proposal.id}`,
          type: 'vote_cast',
          title: 'Voting Activity',
          description: `${proposal.totalVotes} votes cast on "${proposal.title}"`,
          timestamp: proposal.createdAt,
          proposalId: proposal.id,
          proposalTitle: proposal.title,
        });
      }

      // Proposal outcome activity
      if (proposal.status === 'passed') {
        newActivities.push({
          id: `passed-${proposal.id}`,
          type: 'proposal_passed',
          title: 'Proposal Passed',
          description: `"${proposal.title}" received ${proposal.requestedAmount} funding`,
          timestamp: proposal.createdAt,
          proposalId: proposal.id,
          proposalTitle: proposal.title,
        });
      } else if (proposal.status === 'rejected') {
        newActivities.push({
          id: `rejected-${proposal.id}`,
          type: 'proposal_rejected',
          title: 'Proposal Rejected',
          description: `"${proposal.title}" was rejected`,
          timestamp: proposal.createdAt,
          proposalId: proposal.id,
          proposalTitle: proposal.title,
        });
      }

      // Comments activity
      if (proposal.comments && proposal.comments.length > 0) {
        newActivities.push({
          id: `comment-${proposal.id}`,
          type: 'comment_added',
          title: 'Discussion Activity',
          description: `${proposal.comments.length} comments on "${proposal.title}"`,
          timestamp: proposal.createdAt,
          proposalId: proposal.id,
          proposalTitle: proposal.title,
        });
      }
    });

    // Sort by timestamp (most recent first) and limit to 10
    const sortedActivities = newActivities
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
      .slice(0, 10);

    setActivities(sortedActivities);
  }, [proposals]);

  const getActivityIcon = (type: ActivityItem['type']) => {
    switch (type) {
      case 'proposal_created':
        return <Plus className="h-4 w-4 text-blue-500" />;
      case 'proposal_passed':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'proposal_rejected':
        return <XCircle className="h-4 w-4 text-red-500" />;
      case 'vote_cast':
        return <Activity className="h-4 w-4 text-purple-500" />;
      case 'comment_added':
        return <MessageCircle className="h-4 w-4 text-orange-500" />;
      default:
        return <Activity className="h-4 w-4 text-gray-500" />;
    }
  };

  const getActivityColor = (type: ActivityItem['type']) => {
    switch (type) {
      case 'proposal_created':
        return 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 dark:border-blue-400';
      case 'proposal_passed':
        return 'border-green-500 bg-green-50 dark:bg-green-900/20 dark:border-green-400';
      case 'proposal_rejected':
        return 'border-red-500 bg-red-50 dark:bg-red-900/20 dark:border-red-400';
      case 'vote_cast':
        return 'border-purple-500 bg-purple-50 dark:bg-purple-900/20 dark:border-purple-400';
      case 'comment_added':
        return 'border-orange-500 bg-orange-50 dark:bg-orange-900/20 dark:border-orange-400';
      default:
        return 'border-gray-500 bg-gray-50 dark:bg-gray-900/20 dark:border-gray-400';
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Activity className="h-5 w-5" />
          Recent Activity
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {activities.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <Activity className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>No recent activity</p>
            </div>
          ) : (
            activities.map((activity) => (
              <div
                key={activity.id}
                className={`flex items-start gap-3 p-3 rounded-lg border-l-4 ${getActivityColor(activity.type)}`}
              >
                {getActivityIcon(activity.type)}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium dark:text-white">{activity.title}</p>
                    <span className="text-xs text-muted-foreground">
                      {formatDistanceToNow(new Date(activity.timestamp), { addSuffix: true })}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1 dark:text-gray-300">
                    {activity.description}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  );
};
