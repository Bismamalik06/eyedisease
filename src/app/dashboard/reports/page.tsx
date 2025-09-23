
import HistoryTable from '../history/components/history-table';
import { mockScanHistory } from '@/lib/data';

export default function ReportsPage() {
  const filteredHistory = mockScanHistory.filter(scan => scan.results.length > 0);
  return (
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="flex items-center">
          <h1 className="text-2xl md:text-3xl font-headline font-bold">Reports</h1>
        </div>
        <p className="text-muted-foreground">
            View, manage, and download all your past scan reports.
        </p>
        <HistoryTable history={filteredHistory} />
      </main>
  );
}
