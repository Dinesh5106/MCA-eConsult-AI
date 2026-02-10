'use client';
import { Pie, PieChart, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import type { AnalyzeStakeholderCommentsOutput } from '@/ai/flows/analyze-stakeholder-comments';

interface SentimentChartProps {
  stats: AnalyzeStakeholderCommentsOutput['sentimentStats'];
}

export function SentimentChart({ stats }: SentimentChartProps) {
  const data = [
    { name: 'Positive', value: stats.positive, color: 'hsl(var(--chart-1))' },
    { name: 'Negative', value: stats.negative, color: 'hsl(var(--chart-3))' },
    { name: 'Neutral', value: stats.neutral, color: 'hsl(var(--chart-4))' },
  ].filter(d => d.value > 0);

  return (
    <div style={{ width: '100%', height: 300 }}>
        <ResponsiveContainer>
            <PieChart>
                <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label>
                    {data.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                </Pie>
                <Tooltip
                    contentStyle={{
                        background: "hsl(var(--background))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "var(--radius)",
                    }}
                />
            </PieChart>
        </ResponsiveContainer>
    </div>
  );
}
