import Link from 'next/link';
import {
  LayoutDashboard,
  MessageSquareText,
} from 'lucide-react';

import { Icons } from '@/components/icons';
import { UserNav } from '@/components/user-nav';
import { ThemeToggleButton } from '@/components/theme-toggle-button';
import {
  Card,
  CardContent,
} from '@/components/ui/card';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
      <div className="hidden border-r bg-muted/40 md:block">
        <div className="flex h-full max-h-screen flex-col gap-2">
          <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
            <Link href="/" className="flex items-center gap-2 font-semibold">
              <Icons.logo className="h-6 w-6 text-primary" />
              <span className="">MCA eConsult AI</span>
            </Link>
          </div>
          <div className="flex-1">
            <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
              <Link
                href="/dashboard"
                className="flex items-center gap-3 rounded-lg bg-muted px-3 py-2 text-primary transition-all hover:text-primary"
              >
                <LayoutDashboard className="h-4 w-4" />
                Dashboard
              </Link>
            </nav>
          </div>
          <div className="mt-auto p-4">
             <Card>
                <CardContent className="p-2 md:p-4">
                    <div className="flex items-center gap-4">
                        <div className="p-2 bg-primary/10 rounded-full">
                           <MessageSquareText className="h-6 w-6 text-primary"/>
                        </div>
                        <div>
                            <p className="text-sm font-medium">Feedback?</p>
                            <p className="text-xs text-muted-foreground">Help us improve the product.</p>
                        </div>
                    </div>
                </CardContent>
            </Card>
          </div>
        </div>
      </div>
      <div className="flex flex-col">
        <header className="flex h-14 items-center gap-4 border-b bg-muted/40 px-4 lg:h-[60px] lg:px-6">
          <div className="w-full flex-1">
            <h1 className="text-lg font-semibold">Stakeholder Feedback Analysis</h1>
          </div>
          <ThemeToggleButton />
          <UserNav />
        </header>
        <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
