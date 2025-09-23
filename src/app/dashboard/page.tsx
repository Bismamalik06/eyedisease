
import { DashboardStats } from './components/dashboard-stats';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import HistoryTable from './history/components/history-table';
import { mockScanHistory } from '@/lib/data';

export default function DashboardPage() {
  return (
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="flex items-center justify-between space-y-2">
          <div>
            <h1 className="text-3xl font-headline font-bold tracking-tight">
              Welcome Back
            </h1>
            <p className="text-muted-foreground">
              Here&apos;s a summary of your retinal health.
            </p>
          </div>
           <Button asChild>
              <Link href="/dashboard/upload">New Scan <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
        </div>
        <DashboardStats />
        <div className="grid gap-4 md:gap-8">
            <h2 className="text-2xl font-headline font-bold">Recent Scans</h2>
            <HistoryTable history={mockScanHistory.slice(0, 3)} />
        </div>
      </main>
  );
}
