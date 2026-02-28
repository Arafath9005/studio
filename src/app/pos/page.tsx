"use client";

import React, { useState } from 'react';
import { SidebarNav } from '@/components/dashboard/SidebarNav';
import { SidebarInset, SidebarTrigger } from '@/components/ui/sidebar';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  Search, 
  ShoppingCart, 
  Trash2, 
  Plus, 
  Minus, 
  UserPlus, 
  CreditCard, 
  Banknote, 
  Wallet,
  Clock,
  Printer,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogFooter,
  DialogTrigger
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { toast } from '@/hooks/use-toast';
import Image from 'next/image';
import { Product, CartItem, PaymentMethod } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';

// Helper to get image by ID
const getPlaceholder = (id: string) => PlaceHolderImages.find(img => img.id === id) || PlaceHolderImages[0];

// Mock Products using placeholders
const mockProducts: Product[] = [
  { id: '1', name: 'iPhone 15 Pro Max', sku: 'IP15PM-256-BLK', price: 1199, stock: 5, category: 'Phones', requiresSerial: true, reorderLevel: 2, syncStatus: 'synced', image: getPlaceholder('product-phone').imageUrl },
  { id: '2', name: 'Samsung S24 Ultra', sku: 'SSG-S24U-TIT', price: 1299, stock: 3, category: 'Phones', requiresSerial: true, reorderLevel: 1, syncStatus: 'synced', image: getPlaceholder('product-phone').imageUrl },
  { id: '3', name: 'MacBook Air M3', sku: 'MBA-M3-13-8-256', price: 1099, stock: 8, category: 'Laptops', requiresSerial: true, reorderLevel: 3, syncStatus: 'synced', image: getPlaceholder('product-laptop').imageUrl },
  { id: '4', name: 'AirPods Pro 2', sku: 'APP2-WHT', price: 249, stock: 15, category: 'Audio', requiresSerial: true, reorderLevel: 5, syncStatus: 'synced', image: getPlaceholder('product-tablet').imageUrl },
  { id: '5', name: 'Phone Screen Protector', sku: 'SP-UNI-GL', price: 15, stock: 100, category: 'Accessories', requiresSerial: false, reorderLevel: 20, syncStatus: 'synced', image: getPlaceholder('product-phone').imageUrl },
  { id: '6', name: '65W GaN Charger', sku: 'CHRG-65W-BLK', price: 45, stock: 25, category: 'Accessories', requiresSerial: false, reorderLevel: 5, syncStatus: 'synced', image: getPlaceholder('product-laptop').imageUrl },
];

export default function POSPage() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [serialInput, setSerialInput] = useState('');
  const [warrantyMonths, setWarrantyMonths] = useState(12);

  const categories = ['All', ...new Set(mockProducts.map(p => p.category))];
  
  const filteredProducts = mockProducts.filter(p => 
    (activeCategory === 'All' || p.category === activeCategory) &&
    (p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.sku.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const subtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const tax = subtotal * 0.15;
  const total = subtotal + tax;

  const addToCart = (product: Product) => {
    if (product.requiresSerial) {
      setSelectedProduct(product);
      setSerialInput('');
      setWarrantyMonths(12);
      return;
    }

    setCart(prev => {
      const existing = prev.find(i => i.product.id === product.id);
      if (existing) {
        return prev.map(i => i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { product, quantity: 1, warrantyMonths: 0 }];
    });
  };

  const confirmSerialAddToCart = () => {
    if (!selectedProduct) return;
    if (!serialInput.trim()) {
      toast({ title: "Serial Number Required", description: "Please enter a serial number for this item.", variant: "destructive" });
      return;
    }

    setCart(prev => {
      return [...prev, { 
        product: selectedProduct, 
        quantity: 1, 
        serialNumbers: [serialInput], 
        warrantyMonths 
      }];
    });
    setSelectedProduct(null);
  };

  const removeFromCart = (productId: string, serial?: string) => {
    setCart(prev => prev.filter(i => !(i.product.id === productId && i.serialNumbers?.[0] === serial)));
  };

  const updateQuantity = (productId: string, delta: number, serial?: string) => {
    setCart(prev => prev.map(i => {
      if (i.product.id === productId && i.serialNumbers?.[0] === serial) {
        const newQty = Math.max(1, i.quantity + delta);
        return { ...i, quantity: newQty };
      }
      return i;
    }));
  };

  const handleHoldInvoice = () => {
    toast({ title: "Invoice Held", description: "Invoice saved to draft. You can resume later." });
    setCart([]);
  };

  const handleCheckout = (method: PaymentMethod) => {
    toast({ title: "Transaction Successful", description: `Order processed via ${method}.` });
    setCart([]);
    setPaymentModalOpen(false);
  };

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <SidebarNav />
      <SidebarInset className="flex flex-col md:flex-row overflow-hidden">
        <div className="flex-1 flex flex-col min-w-0 border-r overflow-hidden">
          <header className="h-16 flex items-center justify-between px-6 border-b bg-card">
            <div className="flex items-center gap-4 flex-1">
              <SidebarTrigger />
              <div className="relative w-full max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Search products or scan barcode..." 
                  className="pl-9 h-10" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
          </header>

          <div className="p-4 flex gap-2 overflow-x-auto no-scrollbar border-b bg-background/50">
            {categories.map(cat => (
              <Button 
                key={cat} 
                variant={activeCategory === cat ? "default" : "outline"} 
                size="sm"
                className="rounded-full px-4 shrink-0"
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </Button>
            ))}
          </div>

          <ScrollArea className="flex-1 p-6">
            <div className="pos-grid">
              {filteredProducts.map(product => {
                const imgData = PlaceHolderImages.find(img => img.imageUrl === product.image) || PlaceHolderImages[0];
                return (
                  <Card 
                    key={product.id} 
                    className="group cursor-pointer hover:border-primary/50 hover:shadow-md transition-all overflow-hidden"
                    onClick={() => addToCart(product)}
                  >
                    <CardContent className="p-0">
                      <div className="aspect-square relative overflow-hidden bg-muted">
                        <Image 
                          src={product.image || imgData.imageUrl} 
                          alt={product.name} 
                          width={200} 
                          height={200}
                          data-ai-hint={imgData.imageHint}
                          className="object-cover group-hover:scale-105 transition-transform"
                        />
                        {product.stock < 5 && (
                          <Badge variant="destructive" className="absolute top-2 right-2 text-[10px] h-5">Low Stock</Badge>
                        )}
                      </div>
                      <div className="p-3">
                        <h3 className="font-medium text-sm line-clamp-1">{product.name}</h3>
                        <p className="text-xs text-muted-foreground mt-0.5">{product.sku}</p>
                        <div className="mt-3 flex items-center justify-between">
                          <span className="font-bold text-primary">${product.price.toFixed(2)}</span>
                          <div className="w-7 h-7 bg-primary/10 rounded-full flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                            <Plus className="h-4 w-4" />
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </ScrollArea>
        </div>

        <div className="w-full md:w-[400px] flex flex-col bg-card border-l shadow-2xl relative">
          <header className="h-16 flex items-center justify-between px-4 border-b">
            <h2 className="font-bold flex items-center gap-2">
              <ShoppingCart className="h-5 w-5 text-primary" />
              Current Order
            </h2>
            <Button variant="ghost" size="icon" className="text-muted-foreground" onClick={() => setCart([])}>
              <Trash2 className="h-4 w-4" />
            </Button>
          </header>

          <div className="p-4 border-b">
            <Button variant="outline" className="w-full justify-start text-muted-foreground font-normal h-10 border-dashed">
              <UserPlus className="mr-2 h-4 w-4" />
              Assign Customer
            </Button>
          </div>

          <ScrollArea className="flex-1">
            <div className="p-4 space-y-4">
              {cart.length === 0 ? (
                <div className="h-40 flex flex-col items-center justify-center text-muted-foreground">
                  <ShoppingCart className="h-12 w-12 opacity-10 mb-2" />
                  <p className="text-sm">Cart is empty</p>
                </div>
              ) : (
                cart.map((item, index) => (
                  <div key={`${item.product.id}-${index}`} className="group space-y-2">
                    <div className="flex justify-between gap-3">
                      <div className="flex-1">
                        <h4 className="text-sm font-medium leading-tight">{item.product.name}</h4>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs text-muted-foreground">${item.product.price.toFixed(2)}</span>
                        </div>
                        {item.serialNumbers?.[0] && (
                          <div className="mt-1 flex flex-col gap-1">
                            <Badge variant="secondary" className="text-[10px] w-fit font-mono">SN: {item.serialNumbers[0]}</Badge>
                            <span className="text-[10px] text-accent flex items-center">
                              <ShieldCheck className="h-3 w-3 mr-1" />
                              {item.warrantyMonths} Months Warranty
                            </span>
                          </div>
                        )}
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-bold">${(item.product.price * item.quantity).toFixed(2)}</p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center border rounded-md h-8 bg-background">
                        <button 
                          className="px-2 hover:bg-muted" 
                          onClick={() => updateQuantity(item.product.id, -1, item.serialNumbers?.[0])}
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-8 text-center text-xs font-bold">{item.quantity}</span>
                        <button 
                          className="px-2 hover:bg-muted" 
                          onClick={() => updateQuantity(item.product.id, 1, item.serialNumbers?.[0])}
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <button 
                        className="text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity"
                        onClick={() => removeFromCart(item.product.id, item.serialNumbers?.[0])}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </ScrollArea>

          <div className="p-4 border-t bg-muted/30 space-y-4">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">VAT (15%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-lg font-bold border-t pt-2 mt-2">
                <span>Total</span>
                <span className="text-primary">${total.toFixed(2)}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <Button variant="outline" className="h-12" onClick={handleHoldInvoice} disabled={cart.length === 0}>
                <Clock className="mr-2 h-4 w-4" />
                Hold
              </Button>
              <Button variant="outline" className="h-12">
                <Printer className="mr-2 h-4 w-4" />
                Quote
              </Button>
            </div>

            <Dialog open={paymentModalOpen} onOpenChange={setPaymentModalOpen}>
              <DialogTrigger asChild>
                <Button className="w-full h-14 text-lg font-bold shadow-lg" disabled={cart.length === 0}>
                  Pay Now
                  <ChevronRight className="ml-2 h-5 w-5" />
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>Complete Payment</DialogTitle>
                </DialogHeader>
                <div className="py-6 space-y-6">
                  <div className="text-center space-y-1">
                    <p className="text-sm text-muted-foreground uppercase tracking-widest">Amount Due</p>
                    <h3 className="text-4xl font-bold text-primary">${total.toFixed(2)}</h3>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <Button variant="outline" className="h-20 flex flex-col gap-2" onClick={() => handleCheckout('cash')}>
                      <Banknote className="h-6 w-6 text-accent" />
                      Cash
                    </Button>
                    <Button variant="outline" className="h-20 flex flex-col gap-2" onClick={() => handleCheckout('card')}>
                      <CreditCard className="h-6 w-6 text-primary" />
                      Card
                    </Button>
                    <Button variant="outline" className="h-20 flex flex-col gap-2" onClick={() => handleCheckout('bank')}>
                      <Wallet className="h-6 w-6 text-purple-500" />
                      Bank Transfer
                    </Button>
                    <Button variant="outline" className="h-20 flex flex-col gap-2" onClick={() => handleCheckout('credit')}>
                      <UserPlus className="h-6 w-6 text-orange-500" />
                      On Credit
                    </Button>
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="ghost" className="w-full" onClick={() => setPaymentModalOpen(false)}>Cancel</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        <Dialog open={!!selectedProduct} onOpenChange={() => setSelectedProduct(null)}>
          <DialogContent className="max-w-sm">
            <DialogHeader>
              <DialogTitle>Serial & Warranty</DialogTitle>
            </DialogHeader>
            <div className="py-4 space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Serial Number / IMEI</label>
                <Input 
                  placeholder="Scan or type serial..." 
                  value={serialInput}
                  onChange={(e) => setSerialInput(e.target.value)}
                  autoFocus
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Warranty Period (Months)</label>
                <div className="grid grid-cols-4 gap-2">
                  {[3, 6, 12, 24].map(m => (
                    <Button 
                      key={m} 
                      variant={warrantyMonths === m ? "default" : "outline"} 
                      size="sm"
                      onClick={() => setWarrantyMonths(m)}
                    >
                      {m}M
                    </Button>
                  ))}
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="ghost" onClick={() => setSelectedProduct(null)}>Cancel</Button>
              <Button onClick={confirmSerialAddToCart}>Add to Cart</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </SidebarInset>
    </div>
  );
}