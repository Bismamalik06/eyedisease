
'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Bar } from 'recharts';
import { DashboardStats } from "./dashboard-stats";


const severityData = [
  { name: 'Jan', severity: 1 },
  { name: 'Feb', severity: 1.2 },
  { name: 'Mar', severity: 1.1 },
  { name: 'Apr', severity: 1.4 },
  { name: 'May', severity: 1.8 },
  { name: 'Jun', severity: 1.6 },
];

const frequencyData = [
  { name: 'Jan', scans: 2 },
  { name: 'Feb', scans: 1 },
  { name: 'Mar', scans: 3 },
  { name: 'Apr', scans: 1 },
  { name: 'May', scans: 4 },
  { name: 'Jun', scans: 2 },
  { name: 'Jul', scans: 3 },
  { name: 'Aug', scans: 1 },
  { name: 'Sep', scans: 2 },
  { name: 'Oct', scans: 3 },
  { name: 'Nov', scans: 2 },
  { name: 'Dec', scans: 1 },
];


export default function HistoricalData() {
    return (
        <div>
            <h2 className="text-2xl font-headline font-bold mb-4">Historical Data</h2>
            <div className="grid gap-8 md:grid-cols-1">
                <DashboardStats />
                 <div className="grid gap-8 md:grid-cols-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>Disease Severity Over Time</CardTitle>
                        </CardHeader>
                        <CardContent className="h-80">
                             <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={severityData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="name" />
                                <YAxis />
                                <Tooltip />
                                <Line type="monotone" dataKey="severity" stroke="hsl(var(--primary))" strokeWidth={2} />
                                </LineChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>
                     <Card>
                        <CardHeader>
                            <CardTitle>Analysis Frequency</CardTitle>
                        </CardHeader>
                        <CardContent className="h-80">
                             <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={frequencyData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="name" />
                                <YAxis />
                                <Tooltip />
                                <Bar dataKey="scans" fill="hsl(var(--primary))" />
                                </BarChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
