'use client';

import * as React from 'react';
import Image from 'next/image';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowUpDown, MoreHorizontal } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import type { ScanResult } from '@/lib/types';
import { format } from 'date-fns';
import { PlaceHolderImages } from '@/lib/placeholder-images';

type SortKey = keyof ScanResult | 'highestConfidence';

export default function HistoryTable({ history }: { history: ScanResult[] }) {
  const [sortConfig, setSortConfig] = React.useState<{ key: SortKey; direction: 'ascending' | 'descending' } | null>({ key: 'date', direction: 'descending' });

  const sortedHistory = React.useMemo(() => {
    let sortableItems = [...history];
    if (sortConfig !== null) {
      sortableItems.sort((a, b) => {
        let aValue: any;
        let bValue: any;
        
        if(sortConfig.key === 'highestConfidence') {
            aValue = Math.max(0, ...a.results.map(r => r.confidenceScore));
            bValue = Math.max(0, ...b.results.map(r => r.confidenceScore));
        } else {
            aValue = a[sortConfig.key];
            bValue = b[sortConfig.key];
        }

        if (aValue < bValue) {
          return sortConfig.direction === 'ascending' ? -1 : 1;
        }
        if (aValue > bValue) {
          return sortConfig.direction === 'ascending' ? 1 : -1;
        }
        return 0;
      });
    }
    return sortableItems;
  }, [history, sortConfig]);

  const requestSort = (key: SortKey) => {
    let direction: 'ascending' | 'descending' = 'ascending';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };
  
  const getSortIndicator = (key: SortKey) => {
    if (!sortConfig || sortConfig.key !== key) {
        return <ArrowUpDown className="ml-2 h-4 w-4 opacity-30" />;
    }
    return sortConfig.direction === 'ascending' ? '🔼' : '🔽';
  }

  return (
    <div className="border shadow-sm rounded-lg">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="hidden md:table-cell">Scan</TableHead>
            <TableHead>
                <Button variant="ghost" onClick={() => requestSort('date')}>
                    Date
                    {getSortIndicator('date')}
                </Button>
            </TableHead>
            <TableHead>Results</TableHead>
             <TableHead>
                <Button variant="ghost" onClick={() => requestSort('highestConfidence')}>
                    Top Finding
                    {getSortIndicator('highestConfidence')}
                </Button>
            </TableHead>
            <TableHead>Consultant</TableHead>
            <TableHead>
                <span className="sr-only">Actions</span>
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {sortedHistory.map((scan) => {
            const topResult = [...scan.results].sort((a, b) => b.confidenceScore - a.confidenceScore)[0];
            const placeholder = PlaceHolderImages.find(p => p.id === `scan-history-${scan.id}`);
            return (
              <TableRow key={scan.id}>
                <TableCell className="hidden md:table-cell">
                  {placeholder && 
                    <Image
                      alt="Scan thumbnail"
                      className="aspect-square rounded-md object-cover"
                      height="64"
                      src={placeholder.imageUrl}
                      width="64"
                      data-ai-hint={placeholder.imageHint}
                    />
                  }
                </TableCell>
                <TableCell className="font-medium">
                  {format(new Date(scan.date), 'MMM d, yyyy')}
                </TableCell>
                <TableCell>
                  <div className="flex flex-wrap gap-1">
                    {scan.results.map((result) => (
                      <Badge key={result.condition} variant={result.confidenceScore > 0.8 ? "destructive" : "secondary"}>
                        {result.condition}
                      </Badge>
                    ))}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="font-medium">{(topResult.confidenceScore * 100).toFixed(1)}%</div>
                  <div className="text-xs text-muted-foreground">{topResult.condition}</div>
                </TableCell>
                <TableCell>{scan.doctor || 'N/A'}</TableCell>
                <TableCell>
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                        <Button aria-haspopup="true" size="icon" variant="ghost">
                            <MoreHorizontal className="h-4 w-4" />
                            <span className="sr-only">Toggle menu</span>
                        </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuItem>View Details</DropdownMenuItem>
                            <DropdownMenuItem>Download Report</DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
