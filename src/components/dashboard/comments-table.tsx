'use client'

import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
  } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge";
import type { AnalyzeStakeholderCommentsOutput } from "@/ai/flows/analyze-stakeholder-comments";

interface CommentsTableProps {
  comments: AnalyzeStakeholderCommentsOutput['commentsWithSentiment'];
}

type Sentiment = "All" | "Positive" | "Negative" | "Neutral";

const sentimentVariant: { [key in "Positive" | "Negative" | "Neutral"]: "default" | "destructive" | "secondary" } = {
    Positive: 'default',
    Negative: 'destructive',
    Neutral: 'secondary',
};

const sentimentBadgeColor = {
    Positive: 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300',
    Negative: 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300',
    Neutral: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-300'
}

export function CommentsTable({ comments }: CommentsTableProps) {
    const [filter, setFilter] = useState<Sentiment>("All");

    const filteredComments = comments.filter(comment => {
        if (filter === "All") return true;
        return comment.sentiment === filter;
    });

  return (
    <div className="space-y-4">
        <div className="flex items-center justify-end">
            <Select onValueChange={(value: Sentiment) => setFilter(value)} defaultValue="All">
                <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Filter by sentiment" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="All">All Sentiments</SelectItem>
                    <SelectItem value="Positive">Positive</SelectItem>
                    <SelectItem value="Negative">Negative</SelectItem>
                    <SelectItem value="Neutral">Neutral</SelectItem>
                </SelectContent>
            </Select>
        </div>
        <div className="rounded-md border">
            <Table>
                <TableHeader>
                    <TableRow>
                    <TableHead>Comment</TableHead>
                    <TableHead className="w-[120px] text-center">Sentiment</TableHead>
                    <TableHead className="w-[120px] text-right">Confidence</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {filteredComments.length > 0 ? (
                        filteredComments.map((comment, index) => (
                            <TableRow key={index}>
                                <TableCell className="text-muted-foreground">{comment.commentText}</TableCell>
                                <TableCell className="text-center">
                                    <Badge className={sentimentBadgeColor[comment.sentiment]}>
                                        {comment.sentiment}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-right font-medium">
                                    {(comment.confidence * 100).toFixed(0)}%
                                </TableCell>
                            </TableRow>
                        ))
                    ) : (
                        <TableRow>
                            <TableCell colSpan={3} className="h-24 text-center">
                                No comments found for this sentiment.
                            </TableCell>
                        </TableRow>
                    )}
                </TableBody>
            </Table>
        </div>
    </div>
  );
}
