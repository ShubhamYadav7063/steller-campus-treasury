import { Card, CardContent } from '@/components/ui/card';
import { useLanguage } from '@/contexts/LanguageContext';
import { DollarSign, FileText, Users, TrendingUp } from 'lucide-react';

const stats = [
  {
    key: 'totalFunds',
    value: '125,000 XLM',
    icon: DollarSign,
    change: '+12.5%',
    changeType: 'positive' as const,
  },
  {
    key: 'activeProposals',
    value: '8',
    icon: FileText,
    change: '3 new',
    changeType: 'neutral' as const,
  },
  {
    key: 'totalVotes',
    value: '1,247',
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

export const TreasuryStats = () => {
  const { t } = useLanguage();

  return (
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
  );
};
