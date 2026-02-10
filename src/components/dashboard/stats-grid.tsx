import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TrendingUp, TrendingDown, Minus, MessageSquare } from 'lucide-react';
import type { AnalyzeStakeholderCommentsOutput } from '@/ai/flows/analyze-stakeholder-comments';

interface StatsGridProps {
  stats: AnalyzeStakeholderCommentsOutput['sentimentStats'];
  totalComments: number;
}

export function StatsGrid({ stats, totalComments }: StatsGridProps) {
  const items = [
    {
      title: 'Total Comments',
      value: totalComments,
      icon: <MessageSquare className="h-5 w-5 text-muted-foreground" />,
    },
    {
      title: 'Positive',
      value: stats.positive,
      icon: <TrendingUp className="h-5 w-5 text-green-500" />,
    },
    {
      title: 'Negative',
      value: stats.negative,
      icon: <TrendingDown className="h-5 w-5 text-red-500" />,
    },
    {
      title: 'Neutral',
      value: stats.neutral,
      icon: <Minus className="h-5 w-5 text-yellow-500" />,
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {items.map((item) => (
        <Card key={item.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{item.title}</CardTitle>
            {item.icon}
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{item.value}</div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
