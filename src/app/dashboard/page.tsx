import DashboardLayout from './layout';
import DiseaseDetection from './components/disease-detection';
import { DashboardStats } from './components/dashboard-stats';

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="flex items-center justify-between space-y-2">
          <div>
            <h1 className="text-3xl font-headline font-bold tracking-tight">
              Welcome Back, John
            </h1>
            <p className="text-muted-foreground">
              Here&apos;s a summary of your retinal health.
            </p>
          </div>
        </div>
        <DashboardStats />
        <div className="grid gap-4 md:gap-8">
          <DiseaseDetection />
        </div>
      </main>
    </DashboardLayout>
  );
}
