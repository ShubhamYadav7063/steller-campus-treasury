import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useProposals } from '@/contexts/ProposalsContext';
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
  Cell
} from 'recharts';
import { TrendingUp, Users, DollarSign, FileText, Activity } from 'lucide-react';

export const AnalyticsDashboard = () => {
  const { proposals } = useProposals();

  // Calculate analytics data
  const totalProposals = proposals.length;
  const passedProposals = proposals.filter(p => p.status === 'passed').length;
  const rejectedProposals = proposals.filter(p => p.status === 'rejected').length;
  const activeProposals = proposals.filter(p => p.status === 'active').length;
  
  const totalVotes = proposals.reduce((sum, p) => sum + p.totalVotes, 0);
  const totalFundsAllocated = proposals
    .filter(p => p.status === 'passed')
    .reduce((sum, p) => sum + parseInt(p.requestedAmount.replace(/[^\d]/g, '')), 0);

  // Category distribution
  const categoryData = proposals.reduce((acc, proposal) => {
    const category = proposal.category;
    acc[category] = (acc[category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const categoryChartData = Object.entries(categoryData).map(([category, count]) => ({
    category: category.charAt(0).toUpperCase() + category.slice(1).replace('-', ' '),
    count,
  }));

  // Fund allocation by category
  const fundAllocationData = proposals
    .filter(p => p.status === 'passed')
    .reduce((acc, proposal) => {
      const category = proposal.category;
      const amount = parseInt(proposal.requestedAmount.replace(/[^\d]/g, ''));
      acc[category] = (acc[category] || 0) + amount;
      return acc;
    }, {} as Record<string, number>);

  const fundChartData = Object.entries(fundAllocationData).map(([category, amount]) => ({
    category: category.charAt(0).toUpperCase() + category.slice(1).replace('-', ' '),
    amount,
  }));

  // Voting participation over time (mock data)
  const participationData = [
    { month: 'Jan', votes: 120 },
    { month: 'Feb', votes: 180 },
    { month: 'Mar', votes: 250 },
    { month: 'Apr', votes: 320 },
    { month: 'May', votes: 280 },
    { month: 'Jun', votes: 350 },
  ];

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82CA9D'];

  const stats = [
    {
      key: 'totalProposals',
      value: totalProposals.toString(),
      icon: FileText,
      change: 'All time',
      changeType: 'neutral' as const,
    },
    {
      key: 'passedProposals',
      value: passedProposals.toString(),
      icon: TrendingUp,
      change: `${Math.round((passedProposals / totalProposals) * 100)}% success rate`,
      changeType: 'positive' as const,
    },
    {
      key: 'totalVotes',
      value: totalVotes.toLocaleString(),
      icon: Users,
      change: 'Community engagement',
      changeType: 'positive' as const,
    },
    {
      key: 'fundsAllocated',
      value: `${totalFundsAllocated.toLocaleString()} XLM`,
      icon: DollarSign,
      change: 'Total distributed',
      changeType: 'positive' as const,
    },
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold tracking-tight">Analytics Dashboard</h2>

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
            <CardTitle>Proposal Status Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-sm">Passed</span>
                </div>
                <Badge variant="secondary">{passedProposals}</Badge>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <span className="text-sm">Rejected</span>
                </div>
                <Badge variant="secondary">{rejectedProposals}</Badge>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <span className="text-sm">Active</span>
                </div>
                <Badge variant="secondary">{activeProposals}</Badge>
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
              <BarChart data={participationData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="votes" fill="#82ca9d" />
              </BarChart>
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
            {proposals
              .filter(p => p.status === 'passed')
              .sort((a, b) => b.votesFor - a.votesFor)
              .slice(0, 5)
              .map((proposal, index) => (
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
                    <p className="font-semibold">{proposal.requestedAmount}</p>
                    <p className="text-sm text-muted-foreground">{proposal.votesFor} votes</p>
                  </div>
                </div>
              ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
