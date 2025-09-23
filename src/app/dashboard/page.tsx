

import DiseaseDetection from './components/disease-detection';
import HistoricalData from './components/historical-data';

export default function DashboardPage() {
  return (
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="flex items-center justify-between space-y-2">
          <div>
            <h1 className="text-3xl font-headline font-bold tracking-tight">
              Dashboard
            </h1>
            <p className="text-muted-foreground">
              Overview of recent analysis and trends
            </p>
          </div>
        </div>
        <DiseaseDetection />
        <HistoricalData />
      </main>
  );
}
