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

export function CommentForm({ formAction, isPending }: CommentFormProps) {
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [comments, setComments] = useState('');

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
