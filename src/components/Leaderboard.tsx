import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { useRewards } from '@/contexts/RewardsContext';
import { Trophy, Medal, Award, Crown, Star } from 'lucide-react';

interface LeaderboardEntry {
  walletAddress: string;
  totalPoints: number;
  rank: number;
}

export const Leaderboard = () => {
  const { getLeaderboard } = useRewards();
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);

  useEffect(() => {
    const data = getLeaderboard();
    setLeaderboard(data);
  }, [getLeaderboard]);

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Crown className="h-5 w-5 text-yellow-500" />;
      case 2:
        return <Medal className="h-5 w-5 text-gray-400" />;
      case 3:
        return <Award className="h-5 w-5 text-orange-500" />;
      default:
        return <Star className="h-4 w-4 text-muted-foreground" />;
    }
  };

  const getRankColor = (rank: number) => {
    switch (rank) {
      case 1:
        return 'bg-gradient-to-r from-yellow-400 to-yellow-600 text-white';
      case 2:
        return 'bg-gradient-to-r from-gray-300 to-gray-500 text-white';
      case 3:
        return 'bg-gradient-to-r from-orange-400 to-orange-600 text-white';
      default:
        return 'bg-muted';
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Trophy className="h-5 w-5" />
          Leaderboard
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {leaderboard.map((entry) => (
            <div
              key={entry.walletAddress}
              className={`flex items-center gap-3 p-3 rounded-lg ${getRankColor(entry.rank)}`}
            >
              <div className="flex items-center gap-2">
                {getRankIcon(entry.rank)}
                <span className="font-bold text-lg">#{entry.rank}</span>
              </div>
              
              <Avatar className="h-8 w-8">
                <AvatarFallback className="text-xs">
                  {entry.walletAddress.substring(0, 2).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              
              <div className="flex-1">
                <p className="font-medium text-sm">
                  {entry.walletAddress.substring(0, 8)}...{entry.walletAddress.substring(-4)}
                </p>
              </div>
              
              <Badge variant="secondary" className="ml-auto">
                {entry.totalPoints.toLocaleString()} pts
              </Badge>
            </div>
          ))}
        </div>
        
        <div className="mt-4 p-3 bg-muted/50 rounded-lg">
          <p className="text-xs text-muted-foreground text-center">
            Earn points by voting, commenting, and participating in proposals
          </p>
        </div>
      </CardContent>
    </Card>
  );
};
