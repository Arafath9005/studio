"use client";

import React, { useState } from 'react';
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
  Plus, 
  RefreshCw, 
  MoreHorizontal, 
  AlertCircle,
  Package,
  CheckCircle2,
  XCircle
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { toast } from '@/hooks/use-toast';
import { Product } from '@/lib/types';

const initialInventory: Product[] = [
  { id: '1', name: 'iPhone 15 Pro Max', sku: 'IP15PM-256-BLK', price: 1199, stock: 5, category: 'Phones', requiresSerial: true, reorderLevel: 2, syncStatus: 'synced' },
  { id: '2', name: 'Samsung S24 Ultra', sku: 'SSG-S24U-TIT', price: 1299, stock: 1, category: 'Phones', requiresSerial: true, reorderLevel: 2, syncStatus: 'synced' },
  { id: '3', name: 'MacBook Air M3', sku: 'MBA-M3-13-8-256', price: 1099, stock: 0, category: 'Laptops', requiresSerial: true, reorderLevel: 3, syncStatus: 'pending' },
  { id: '4', name: 'AirPods Pro 2', sku: 'APP2-WHT', price: 249, stock: 15, category: 'Audio', requiresSerial: true, reorderLevel: 5, syncStatus: 'synced' },
  { id: '5', name: 'Phone Screen Protector', sku: 'SP-UNI-GL', price: 15, stock: 100, category: 'Accessories', requiresSerial: false, reorderLevel: 20, syncStatus: 'synced' },
];

export default function InventoryPage() {
  const [inventory, setInventory] = useState<Product[]>(initialInventory);
  const [search, setSearch] = useState('');
  const [isSyncing, setIsSyncing] = useState(false);

  const handleSync = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      toast({ title: "WooCommerce Synced", description: "Product stock levels updated successfully." });
    }, 2000);
  };

  const filtered = inventory.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase()) || 
    p.sku.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex h-screen bg-background">
      <SidebarNav />
      <SidebarInset>
        <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b bg-card px-6">
          <div className="flex items-center gap-4">
            <SidebarTrigger />
            <h1 className="font-headline font-bold text-xl">Inventory Management</h1>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={handleSync} disabled={isSyncing}>
              <RefreshCw className={`mr-2 h-4 w-4 ${isSyncing ? 'animate-spin' : ''}`} />
              Sync WooCommerce
            </Button>
            <Button size="sm">
              <Plus className="mr-2 h-4 w-4" />
              Add Product
            </Button>
          </div>
        </header>

        <main className="p-6">
          <div className="bg-card rounded-lg border shadow-sm">
            <div className="p-4 border-b flex items-center justify-between bg-muted/20">
              <div className="relative w-full max-w-sm">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Search products..." 
                  className="pl-9" 
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 rounded-full bg-accent" />
                  <span>In Stock</span>
                </div>
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 rounded-full bg-destructive" />
                  <span>Low/Out</span>
                </div>
              </div>
            </div>

            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Product Info</TableHead>
                  <TableHead>SKU</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Price</TableHead>
                  <TableHead>Stock Level</TableHead>
                  <TableHead>WooSync</TableHead>
                  <TableHead className="w-[50px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell>
                      <div>
                        <p className="font-medium text-sm">{item.name}</p>
                        <p className="text-[10px] text-muted-foreground uppercase">{item.requiresSerial ? 'Serial Tracking' : 'Standard'}</p>
                      </div>
                    </TableCell>
                    <TableCell className="font-mono text-xs">{item.sku}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="font-normal">{item.category}</Badge>
                    </TableCell>
                    <TableCell>${item.price.toFixed(2)}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <span className={`font-bold ${item.stock <= item.reorderLevel ? 'text-destructive' : 'text-accent'}`}>
                          {item.stock}
                        </span>
                        {item.stock <= item.reorderLevel && (
                          <AlertCircle className="h-4 w-4 text-destructive" />
                        )}
                      </div>
                    </TableCell>
                    <TableCell>
                      {item.syncStatus === 'synced' && (
                        <div className="flex items-center gap-1 text-[10px] text-accent font-bold uppercase">
                          <CheckCircle2 className="h-3 w-3" />
                          Synced
                        </div>
                      )}
                      {item.syncStatus === 'pending' && (
                        <div className="flex items-center gap-1 text-[10px] text-orange-500 font-bold uppercase">
                          <RefreshCw className="h-3 w-3" />
                          Pending
                        </div>
                      )}
                      {item.syncStatus === 'failed' && (
                        <div className="flex items-center gap-1 text-[10px] text-destructive font-bold uppercase">
                          <XCircle className="h-3 w-3" />
                          Failed
                        </div>
                      )}
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>Edit Product</DropdownMenuItem>
                          <DropdownMenuItem>Adjust Stock</DropdownMenuItem>
                          <DropdownMenuItem>View History</DropdownMenuItem>
                          <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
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