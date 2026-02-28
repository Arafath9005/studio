
"use client";

import React from 'react';
import { SidebarNav } from '@/components/dashboard/SidebarNav';
import { SidebarInset, SidebarTrigger } from '@/components/ui/sidebar';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { 
  Search, 
  Printer, 
  Eye, 
  ArrowLeftRight,
  Download,
  Filter
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const salesHistory = [
  { id: 'INV-1001', customer: 'Walk-in Customer', date: '2024-05-20 14:30', amount: 1378.85, method: 'Cash', status: 'Paid' },
  { id: 'INV-1002', customer: 'Alice Smith', date: '2024-05-20 15:45', amount: 249.00, method: 'Card', status: 'Paid' },
  { id: 'INV-1003', customer: 'Corporate Tech Ltd', date: '2024-05-21 09:15', amount: 4500.00, method: 'Bank Transfer', status: 'Partial' },
  { id: 'QUO-501', customer: 'John Doe', date: '2024-05-21 11:00', amount: 1299.00, method: 'N/A', status: 'Quoted' },
  { id: 'INV-1004', customer: 'Mark Wilson', date: '2024-05-21 12:30', amount: 45.00, method: 'Cash', status: 'Refunded' },
];

export default function SalesHistoryPage() {
  return (
    <div className="flex h-screen bg-background">
      <SidebarNav />
      <SidebarInset>
        <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b bg-card px-6">
          <div className="flex items-center gap-4">
            <SidebarTrigger />
            <h1 className="font-headline font-bold text-xl">Sales History</h1>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
            <Button variant="outline" size="sm">
              <Filter className="mr-2 h-4 w-4" />
              Filter
            </Button>
          </div>
        </header>

        <main className="p-6">
          <div className="bg-card rounded-lg border shadow-sm">
            <div className="p-4 border-b bg-muted/20">
              <div className="relative w-full max-w-sm">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search invoices, customers..." className="pl-9" />
              </div>
            </div>

            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Invoice #</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Date & Time</TableHead>
                  <TableHead>Payment Method</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Total Amount</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {salesHistory.map((sale) => (
                  <TableRow key={sale.id}>
                    <TableCell className="font-bold text-primary">{sale.id}</TableCell>
                    <TableCell className="font-medium">{sale.customer}</TableCell>
                    <TableCell className="text-muted-foreground text-xs">{sale.date}</TableCell>
                    <TableCell>{sale.method}</TableCell>
                    <TableCell>
                      <Badge 
                        variant={
                          sale.status === 'Paid' ? 'default' : 
                          sale.status === 'Quoted' ? 'outline' : 
                          sale.status === 'Refunded' ? 'destructive' : 'secondary'
                        }
                        className={sale.status === 'Paid' ? 'bg-accent hover:bg-accent/80' : ''}
                      >
                        {sale.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right font-bold">${sale.amount.toFixed(2)}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Button variant="ghost" size="icon" title="View Detail">
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" title="Print Invoice">
                          <Printer className="h-4 w-4" />
                        </Button>
                        {sale.status === 'Quoted' && (
                          <Button variant="ghost" size="icon" title="Convert to Invoice">
                            <ArrowLeftRight className="h-4 w-4 text-accent" />
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </main>
      </SidebarInset>
    </div>
  );
}
