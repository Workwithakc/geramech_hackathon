import React, { useState } from 'react';
import { Search, ShoppingCart, Star, X, Check, Minus, Plus, CreditCard } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import DashboardLayout from '@/components/DashboardLayout';
import { toast } from 'sonner';

const parts = [
  { id: 1, name: 'Engine Oil - Synthetic 5W-40', brand: 'Castrol', price: 899, rating: 4.8, image: '🛢️', category: 'Engine', genuine: true },
  { id: 2, name: 'Air Filter', brand: 'Mann Filter', price: 599, rating: 4.6, image: '🔧', category: 'Filters', genuine: true },
  { id: 3, name: 'Brake Pads (Front)', brand: 'Bosch', price: 1499, rating: 4.9, image: '🔩', category: 'Brakes', genuine: true },
  { id: 4, name: 'Spark Plugs (Set of 4)', brand: 'NGK', price: 799, rating: 4.7, image: '⚡', category: 'Engine', genuine: true },
  { id: 5, name: 'Wiper Blades (Pair)', brand: 'Bosch', price: 449, rating: 4.5, image: '💨', category: 'Accessories', genuine: false },
  { id: 6, name: 'Battery 12V 50Ah', brand: 'Amaron', price: 4499, rating: 4.8, image: '🔋', category: 'Electrical', genuine: true },
  { id: 7, name: 'AC Filter', brand: 'Fram', price: 349, rating: 4.4, image: '❄️', category: 'Filters', genuine: true },
  { id: 8, name: 'Coolant (1L)', brand: 'Valvoline', price: 299, rating: 4.6, image: '🧪', category: 'Fluids', genuine: true },
];

const categories = ['All', 'Engine', 'Filters', 'Brakes', 'Electrical', 'Accessories', 'Fluids'];

const PartsStore = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('popular');
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutComplete, setCheckoutComplete] = useState(false);

  const filteredParts = parts
    .filter(part =>
      (selectedCategory === 'All' || part.category === selectedCategory) &&
      part.name.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0;
    });

  const addToCart = (part) => {
    const existingItem = cart.find(item => item.id === part.id);
    if (existingItem) {
      setCart(cart.map(item =>
        item.id === part.id ? { ...item, quantity: item.quantity + 1 } : item
      ));
      toast.success(`Added another ${part.name}`, {
        description: `Quantity: ${existingItem.quantity + 1}`
      });
    } else {
      setCart([...cart, { ...part, quantity: 1 }]);
      toast.success('Added to Cart!', {
        description: part.name
      });
    }
  };

  const updateQuantity = (partId, change) => {
    setCart(cart.map(item => {
      if (item.id === partId) {
        const newQty = item.quantity + change;
        return newQty > 0 ? { ...item, quantity: newQty } : item;
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const removeFromCart = (partId) => {
    setCart(cart.filter(item => item.id !== partId));
    toast.info('Item removed from cart');
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleCheckout = () => {
    setCheckoutComplete(true);
    toast.success('Order Placed Successfully!', {
      description: `Total: ₹${cartTotal.toLocaleString()} - You'll receive a confirmation shortly.`
    });
    setTimeout(() => {
      setCart([]);
      setCartOpen(false);
      setCheckoutComplete(false);
    }, 2000);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Spare Parts Store</h1>
            <p className="text-gray-600 mt-1">Genuine parts with warranty</p>
          </div>
          <Button
            onClick={() => setCartOpen(true)}
            className="bg-blue-600 hover:bg-blue-700 relative"
          >
            <ShoppingCart className="w-5 h-5" />
            {cartItemCount > 0 && (
              <Badge className="absolute -top-2 -right-2 bg-red-500 h-6 w-6 flex items-center justify-center p-0">
                {cartItemCount}
              </Badge>
            )}
          </Button>
        </div>

        {/* Search & Filters */}
        <Card>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <Input
                    placeholder="Search parts..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 h-12"
                  />
                </div>
              </div>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="h-12">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="popular">Most Popular</SelectItem>
                  <SelectItem value="price-low">Price: Low to High</SelectItem>
                  <SelectItem value="price-high">Price: High to Low</SelectItem>
                  <SelectItem value="rating">Highest Rated</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex gap-2 mt-4 overflow-x-auto">
              {categories.map(cat => (
                <Button
                  key={cat}
                  variant={selectedCategory === cat ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Parts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredParts.map(part => (
            <Card key={part.id} className="hover:shadow-lg transition-all">
              <CardHeader>
                <div className="text-6xl text-center mb-2">{part.image}</div>
                <CardTitle className="text-base">{part.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600 mb-2">{part.brand}</p>
                <div className="flex items-center gap-1 mb-3">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm font-semibold">{part.rating}</span>
                  {part.genuine && (
                    <Badge variant="secondary" className="ml-auto text-xs">Genuine</Badge>
                  )}
                </div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-2xl font-bold text-blue-600">₹{part.price}</span>
                </div>
                <Button
                  onClick={() => addToCart(part)}
                  className="w-full"
                  size="sm"
                >
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  Add to Cart
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Cart Dialog */}
        <Dialog open={cartOpen} onOpenChange={setCartOpen}>
          <DialogContent className="max-w-lg max-h-[80vh] overflow-hidden flex flex-col">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <ShoppingCart className="w-5 h-5" />
                Your Cart ({cartItemCount} items)
              </DialogTitle>
            </DialogHeader>

            {checkoutComplete ? (
              <div className="flex-1 flex flex-col items-center justify-center py-12">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-4">
                  <Check className="w-10 h-10 text-green-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Order Placed!</h3>
                <p className="text-gray-600 mt-2">Thank you for your purchase</p>
              </div>
            ) : cart.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center py-12">
                <ShoppingCart className="w-16 h-16 text-gray-300 mb-4" />
                <p className="text-gray-600">Your cart is empty</p>
                <Button onClick={() => setCartOpen(false)} variant="outline" className="mt-4">
                  Continue Shopping
                </Button>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto space-y-3 py-4">
                  {cart.map(item => (
                    <div key={item.id} className="flex items-center gap-3 p-3 border rounded-lg">
                      <div className="text-3xl">{item.image}</div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-sm truncate">{item.name}</h4>
                        <p className="text-blue-600 font-bold">₹{item.price}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          size="icon"
                          variant="outline"
                          className="h-8 w-8"
                          onClick={() => updateQuantity(item.id, -1)}
                        >
                          <Minus className="w-4 h-4" />
                        </Button>
                        <span className="w-8 text-center font-semibold">{item.quantity}</span>
                        <Button
                          size="icon"
                          variant="outline"
                          className="h-8 w-8"
                          onClick={() => updateQuantity(item.id, 1)}
                        >
                          <Plus className="w-4 h-4" />
                        </Button>
                      </div>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="h-8 w-8 text-red-500"
                        onClick={() => removeFromCart(item.id)}
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>

                <div className="border-t pt-4 space-y-4">
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span className="text-blue-600">₹{cartTotal.toLocaleString()}</span>
                  </div>
                  <Button
                    onClick={handleCheckout}
                    className="w-full h-12 bg-green-600 hover:bg-green-700"
                  >
                    <CreditCard className="w-5 h-5 mr-2" />
                    Checkout - ₹{cartTotal.toLocaleString()}
                  </Button>
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
};

export default PartsStore;
