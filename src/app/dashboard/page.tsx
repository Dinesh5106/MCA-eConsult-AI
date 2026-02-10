'use client';
import { useActionState, useState } from 'react';
import { CommentForm } from '@/components/dashboard/comment-form';
import { AnalysisDisplay } from '@/components/dashboard/analysis-display';
import { analyzeComments, type State } from './actions';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { FileQuestion, Lightbulb } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

export default function DashboardPage() {
  const initialState: State = {};
  const [state, formAction, isPending] = useActionState(analyzeComments, initialState);

  const WelcomeState = () => (
    <div className="flex flex-1 items-center justify-center rounded-lg border border-dashed shadow-sm">
      <div className="flex flex-col items-center gap-2 text-center">
        <FileQuestion className="h-12 w-12 text-muted-foreground" />
        <h3 className="text-2xl font-bold tracking-tight">No Analysis Yet</h3>
        <p className="text-sm text-muted-foreground">
          Input comments to start the AI-powered analysis.
        </p>
        <div className="mt-4 flex items-center gap-2 rounded-md bg-muted p-4 text-sm">
          <Lightbulb className="h-5 w-5 text-primary" />
          <span>You can paste text or upload a CSV file to begin.</span>
        </div>
      </div>
    </div>
  );

  const LoadingState = () => (
    <div className="space-y-6">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Skeleton className="h-[126px] w-full" />
            <Skeleton className="h-[126px] w-full" />
            <Skeleton className="h-[126px] w-full" />
            <Skeleton className="h-[126px] w-full" />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
                <Skeleton className="h-[300px] w-full" />
            </div>
            <div>
                <Skeleton className="h-[300px] w-full" />
            </div>
        </div>
        <Skeleton className="h-[400px] w-full" />
    </div>
  );

  return (
    <div className="flex flex-col gap-6">
      <CommentForm formAction={formAction} isPending={isPending} />

      {state?.error && (
        <Alert variant="destructive">
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{state.message}</AlertDescription>
        </Alert>
      )}

      {isPending ? (
        <LoadingState />
      ) : state?.data ? (
        <AnalysisDisplay analysis={state.data} />
      ) : (
        <WelcomeState />
      )}
    </div>
  );
}
