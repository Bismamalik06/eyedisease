import DashboardLayout from '../layout';
import HistoryTable from './components/history-table';
import { mockScanHistory } from '@/lib/data';

export default function HistoryPage() {
  return (
    <DashboardLayout>
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="flex items-center">
          <h1 className="text-2xl md:text-3xl font-headline font-bold">Scan History</h1>
        </div>
        <HistoryTable history={mockScanHistory} />
      </main>
    </DashboardLayout>
  );
}
