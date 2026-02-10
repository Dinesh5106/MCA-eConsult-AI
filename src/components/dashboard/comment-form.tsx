'use client';
import { useRef, useState } from 'react';
import Papa from 'papaparse';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Upload, WandSparkles } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface CommentFormProps {
    formAction: (payload: FormData) => void;
    isPending: boolean;
}

const sampleComments = `The proposed amendment to Section 5(a) is a welcome change and will greatly benefit small businesses by reducing the compliance burden.
I strongly object to the new data retention policy outlined in Clause 12. It's a gross invasion of privacy with no clear justification for such long-term storage of personal information.
While the intent of the bill is commendable, the language in Chapter 3 is too ambiguous and could lead to inconsistent enforcement. I suggest a revision for clarity.
The environmental impact assessment framework needs to be more stringent. The current proposal does not go far enough to protect our natural resources.
The provision for public-private partnerships is a step in the right direction. This will accelerate infrastructure development and create jobs.
The timeline for implementation seems overly optimistic. A phased rollout would be more practical and allow for adjustments based on initial feedback.
I am concerned about the lack of a dedicated appeals process. Citizens must have a clear and accessible way to challenge decisions made under this new regulation.
Kudos to the committee for including provisions for digital literacy programs. This is crucial for ensuring equitable access for all citizens in the digital age.
The definition of 'essential services' should be expanded to include internet access, especially in rural areas. The current definition is too narrow.`;

export function CommentForm({ formAction, isPending }: CommentFormProps) {
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [comments, setComments] = useState(sampleComments);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        if (results.errors.length > 0) {
          console.error('CSV parsing errors:', results.errors);
          toast({
            title: "CSV Parsing Error",
            description: `Could not parse the CSV file. Please check its format. Error: ${results.errors[0].message}`,
            variant: "destructive",
          });
          return;
        }

        if (!results.meta.fields?.includes('comment')) {
          toast({
            title: "Invalid CSV format",
            description: "The CSV file must contain a 'comment' column.",
            variant: "destructive",
          });
          return;
        }

        const parsedComments = results.data
          .map((row: any) => row.comment)
          .filter(Boolean)
          .join('\n');
        
        setComments(parsedComments);
        toast({
          title: "File Uploaded",
          description: `${results.data.length} comments loaded from ${file.name}.`,
        });
      },
    });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Submit Comments for Analysis</CardTitle>
        <CardDescription>
          Paste comments directly or upload a CSV file. Each comment should be on a new line.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form ref={formRef} action={formAction}>
          <div className="grid w-full gap-4">
            <div className="space-y-2">
              <Label htmlFor="comments">Stakeholder Comments</Label>
              <Textarea
                id="comments"
                name="comments"
                placeholder="Enter comments here, one per line..."
                className="min-h-[150px] resize-y"
                value={comments}
                onChange={(e) => setComments(e.target.value)}
              />
            </div>
            <div className="flex flex-col sm:flex-row gap-2">
              <Button type="submit" disabled={isPending || !comments.trim()} className="w-full sm:w-auto">
                <WandSparkles className="mr-2 h-4 w-4" />
                {isPending ? 'Analyzing...' : 'Run AI Analysis'}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => fileInputRef.current?.click()}
                className="w-full sm:w-auto"
              >
                <Upload className="mr-2 h-4 w-4" />
                Upload CSV
              </Button>
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept=".csv"
                className="hidden"
              />
            </div>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
