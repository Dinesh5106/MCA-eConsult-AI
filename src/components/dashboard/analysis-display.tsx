import type { AnalyzeStakeholderCommentsOutput } from "@/ai/flows/analyze-stakeholder-comments";
import { StatsGrid } from "./stats-grid";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { KeywordsDisplay } from "./keywords-display";
import { SentimentChart } from "./sentiment-chart";
import { CommentsTable } from "./comments-table";

interface AnalysisDisplayProps {
    analysis: AnalyzeStakeholderCommentsOutput;
}

export function AnalysisDisplay({ analysis }: AnalysisDisplayProps) {
    const totalComments = analysis.commentsWithSentiment.length;

    return (
        <div className="space-y-6">
            <StatsGrid stats={analysis.sentimentStats} totalComments={totalComments} />
            
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                <Card className="lg:col-span-3">
                    <CardHeader>
                        <CardTitle>Sentiment Distribution</CardTitle>
                        <CardDescription>A breakdown of stakeholder sentiment.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <SentimentChart stats={analysis.sentimentStats} />
                    </CardContent>
                </Card>
                <div className="lg:col-span-2 space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>AI-Generated Summary</CardTitle>
                             <CardDescription>A concise overview of all comments.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground">{analysis.summary}</p>
                        </CardContent>
                    </Card>
                    <KeywordsDisplay keywords={analysis.topKeywords} />
                </div>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Analyzed Comments</CardTitle>
                    <CardDescription>
                        View and filter individual comments by their classified sentiment.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <CommentsTable comments={analysis.commentsWithSentiment} />
                </CardContent>
            </Card>
        </div>
    )
}
