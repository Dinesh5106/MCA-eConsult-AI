import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge";

interface KeywordsDisplayProps {
    keywords: string[];
}

export function KeywordsDisplay({ keywords }: KeywordsDisplayProps) {
  return (
    <Card>
        <CardHeader>
            <CardTitle>Top Keywords</CardTitle>
            <CardDescription>Most frequent themes in the comments.</CardDescription>
        </CardHeader>
        <CardContent>
            <div className="flex flex-wrap gap-2">
                {keywords.map((keyword, index) => (
                    <Badge 
                        key={index} 
                        variant={index < 2 ? "default" : "secondary"}
                        className="text-sm"
                        style={{
                            fontSize: `${1 - index * 0.05}rem`,
                            opacity: `${1 - index * 0.1}`
                        }}
                    >
                        {keyword}
                    </Badge>
                ))}
            </div>
        </CardContent>
    </Card>
  )
}
