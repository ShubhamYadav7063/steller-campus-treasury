import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useAnalytics } from '@/contexts/AnalyticsContext';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  Area,
  AreaChart
} from 'recharts';
import { TrendingUp, Users, DollarSign, FileText, Activity, RefreshCw, Zap } from 'lucide-react';

export const RealTimeAnalytics = () => {
  const { analyticsData, isLoading, refreshAnalytics } = useAnalytics();

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82CA9D'];

  // Convert category data for charts
  const categoryChartData = Object.entries(analyticsData.categoryDistribution).map(([category, count]) => ({
    category: category.charAt(0).toUpperCase() + category.slice(1).replace('-', ' '),
    count,
  }));

  const fundChartData = Object.entries(analyticsData.fundAllocationByCategory).map(([category, amount]) => ({
    category: category.charAt(0).toUpperCase() + category.slice(1).replace('-', ' '),
    amount,
  }));

  const stats = [
    {
      key: 'totalProposals',
      value: analyticsData.totalProposals.toString(),
      icon: FileText,
      change: 'All time',
      changeType: 'neutral' as const,
    },
    {
      key: 'passedProposals',
      value: analyticsData.passedProposals.toString(),
      icon: TrendingUp,
      change: `${Math.round((analyticsData.passedProposals / analyticsData.totalProposals) * 100)}% success rate`,
      changeType: 'positive' as const,
    },
    {
      key: 'totalVotes',
      value: analyticsData.totalVotes.toLocaleString(),
      icon: Users,
      change: `${Math.round(analyticsData.participationRate)}% participation`,
      changeType: 'positive' as const,
    },
    {
      key: 'fundsAllocated',
      value: `${analyticsData.totalFundsAllocated.toLocaleString()} XLM`,
      icon: DollarSign,
      change: 'Total distributed',
      changeType: 'positive' as const,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h2 className="text-3xl font-bold tracking-tight">Real-Time Analytics</h2>
          <div className="flex items-center gap-1 text-green-500">
            <Zap className="h-4 w-4" />
            <span className="text-sm font-medium">Live</span>
          </div>
        </div>
        <Button 
          variant="outline" 
          size="sm" 
          onClick={refreshAnalytics}
          disabled={isLoading}
          className="flex items-center gap-2"
        >
          <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
          Refresh
        </Button>
      </div>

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
                      {stat.key === 'totalProposals' ? 'Total Proposals' :
                       stat.key === 'passedProposals' ? 'Passed Proposals' :
                       stat.key === 'totalVotes' ? 'Total Votes' : 'Funds Allocated'}
                    </p>
                    <p className="mt-2 text-3xl font-bold tracking-tight">{stat.value}</p>
                    <p className={`mt-1 text-sm ${
                      stat.changeType === 'positive' ? 'text-green-600' : 'text-muted-foreground'
                    }`}>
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

      {/* Charts */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Proposal Status Distribution */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5" />
              Proposal Status Distribution
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-sm">Passed</span>
                </div>
                <Badge variant="secondary">{analyticsData.passedProposals}</Badge>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <span className="text-sm">Rejected</span>
                </div>
                <Badge variant="secondary">{analyticsData.rejectedProposals}</Badge>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <span className="text-sm">Active</span>
                </div>
                <Badge variant="secondary">{analyticsData.activeProposals}</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Category Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Proposals by Category</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={categoryChartData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ category, count }) => `${category}: ${count}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="count"
                >
                  {categoryChartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Fund Allocation by Category */}
        <Card>
          <CardHeader>
            <CardTitle>Fund Allocation by Category</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={fundChartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="category" />
                <YAxis />
                <Tooltip formatter={(value) => [`${value} XLM`, 'Amount']} />
                <Bar dataKey="amount" fill="#8884d8" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Voting Participation Trend */}
        <Card>
          <CardHeader>
            <CardTitle>Voting Participation Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={analyticsData.votingTrend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Area type="monotone" dataKey="votes" stroke="#8884d8" fill="#8884d8" fillOpacity={0.3} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Top Performing Proposals */}
      <Card>
        <CardHeader>
          <CardTitle>Top Performing Proposals</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {analyticsData.topProposals.map((proposal, index) => (
              <div key={proposal.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary font-semibold text-sm">
                    {index + 1}
                  </div>
                  <div>
                    <h4 className="font-semibold">{proposal.title}</h4>
                    <p className="text-sm text-muted-foreground">{proposal.category}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold">{proposal.votes} votes</p>
                  <Badge variant="outline">{proposal.category}</Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Performance Metrics */}
      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Participation Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center">
              <div className="text-4xl font-bold text-green-600">
                {Math.round(analyticsData.participationRate)}%
              </div>
              <p className="text-sm text-muted-foreground mt-2">
                Community engagement
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Average Votes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600">
                {Math.round(analyticsData.averageVotesPerProposal)}
              </div>
              <p className="text-sm text-muted-foreground mt-2">
                Per proposal
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Success Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-600">
                {Math.round((analyticsData.passedProposals / analyticsData.totalProposals) * 100)}%
              </div>
              <p className="text-sm text-muted-foreground mt-2">
                Proposals passed
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
