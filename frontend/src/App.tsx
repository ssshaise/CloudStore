import { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  ShoppingCart, 
  Package, 
  CreditCard, 
  BellRing, 
  CheckCircle2, 
  Trash2, 
  Plus, 
  Minus, 
  Monitor, 
  Headphones, 
  MousePointer2, 
  LayoutGrid,
  X
} from 'lucide-react';

interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
}

interface CartItem {
  product_id: number;
  quantity: number;
}

const DEMO_USER_ID = "ssshaise_student";

function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [notification, setNotification] = useState<{message: string, type: 'success' | 'info'} | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    const initStore = async () => {
      try {
        const productRes = await axios.get<Product[]>('http://localhost/products/products');
        setProducts(productRes.data);
        await fetchCart();
      } catch (err) {
        console.error("Store sync failed:", err);
      } finally {
        setLoading(false);
      }
    };
    initStore();
  }, []);

  const fetchCart = async () => {
    try {
      const res = await axios.get(`http://localhost/cart/cart/${DEMO_USER_ID}`);
      setCartItems(res.data);
    } catch (err) {
      console.error("Cart sync failed:", err);
    }
  };

  const showToast = (msg: string, type: 'success' | 'info') => {
    setNotification({ message: msg, type });
    setTimeout(() => setNotification(null), 4000);
  };

  const handleUpdateQuantity = async (productId: number, quantity: number) => {
    if (quantity < 1) return;
    try {
      await axios.post(`http://localhost/cart/cart/${DEMO_USER_ID}`, {
        product_id: productId,
        quantity: quantity
      });
      await fetchCart();
    } catch (err) {
      console.error("Update failed:", err);
    }
  };

  const handleAddToCart = (product: Product) => {
    const existing = cartItems.find(item => item.product_id === product.id);
    const newQty = existing ? existing.quantity + 1 : 1;
    handleUpdateQuantity(product.id, newQty);
    showToast(`Added ${product.name} to bag`, 'success');
  };

  const handleDeleteItem = async (productId: number) => {
    try {
      await axios.delete(`http://localhost/cart/cart/${DEMO_USER_ID}/${productId}`);
      showToast("Removed from bag", "info");
      await fetchCart();
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

  const handleCheckout = async () => {
    if (cartItems.length === 0) return;
    try {
      showToast("Processing Payment...", "info");
      const orderRes = await axios.post(`http://localhost/orders/orders?product_id=${cartItems[0].product_id}&quantity=${cartItems[0].quantity}`);
      const orderId = orderRes.data.order_id;
      const total = cartTotal;

      await axios.post('http://localhost/payments/process-payment', {
        order_id: orderId,
        amount: total,
        payment_method: "CloudCard"
      });

      await axios.post('http://localhost/notifications/send-email', {
        user_email: "ssshaise@github.com",
        message: `Order ${orderId} confirmed.`
      });

      showToast("Order Successful!", "success");
      setIsCartOpen(false);
    } catch (err) {
      showToast("Checkout failed", "info");
    }
  };

  const cartTotal = cartItems.reduce((acc, item) => {
    const p = products.find(prod => prod.id === item.product_id);
    return acc + (p?.price || 0) * item.quantity;
  }, 0);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans selection:bg-indigo-500/30">
      
      {/* Navbar */}
      <header className="bg-black/50 backdrop-blur-xl border-b border-white/5 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
          <div className="flex items-center gap-3 text-indigo-500">
            <LayoutGrid size={28} strokeWidth={2.5} />
            <h1 className="text-xl font-black tracking-tighter uppercase italic">CloudStore</h1>
          </div>
          <button 
            onClick={() => setIsCartOpen(true)}
            className="group relative p-3 bg-white/5 rounded-2xl hover:bg-white/10 transition-all border border-white/5"
          >
            <ShoppingCart size={22} className="text-white/70 group-hover:text-white" />
            {cartItems.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-indigo-600 text-white text-[10px] font-bold h-5 w-5 rounded-full flex items-center justify-center shadow-lg shadow-indigo-500/50">
                {cartItems.length}
              </span>
            )}
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12">
        
        {/* Notifications */}
        {notification && (
          <div className={`fixed bottom-8 left-1/2 -translate-x-1/2 p-4 rounded-2xl shadow-2xl flex items-center gap-4 text-white z-[60] animate-in slide-in-from-bottom-10 fade-in duration-300 ${notification.type === 'success' ? 'bg-emerald-600' : 'bg-indigo-600'}`}>
            {notification.type === 'success' ? <CheckCircle2 size={20}/> : <BellRing size={20}/>}
            <span className="font-bold text-sm tracking-wide">{notification.message}</span>
          </div>
        )}

        {/* Catalog Header */}
        <div className="mb-12">
           <h2 className="text-5xl font-black tracking-tighter mb-2">CATALOG</h2>
           <div className="h-1 w-20 bg-indigo-600 rounded-full"></div>
        </div>
        
        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {loading ? (
            [1,2,3,4,5,6].map(i => <div key={i} className="h-96 bg-white/5 animate-pulse rounded-[2.5rem]" />)
          ) : (
            products.map(product => {
              const isMonitor = product.name.toLowerCase().includes('monitor');
              const isAudio = product.name.toLowerCase().includes('headphone');
              const isInput = product.name.toLowerCase().includes('mouse') || product.name.toLowerCase().includes('keyboard');

              return (
                <div key={product.id} className="bg-[#111] p-8 rounded-[2.5rem] border border-white/5 hover:border-indigo-500/50 transition-all duration-500 group flex flex-col">
                  <div className={`h-56 rounded-3xl mb-8 flex items-center justify-center transition-all duration-500 ${
                    isMonitor ? 'bg-blue-500/10 text-blue-400 group-hover:bg-blue-500/20' : 
                    isAudio ? 'bg-purple-500/10 text-purple-400 group-hover:bg-purple-500/20' : 
                    isInput ? 'bg-indigo-500/10 text-indigo-400 group-hover:bg-indigo-500/20' : 'bg-white/5 text-white/20'
                  }`}>
                    {isMonitor && <Monitor size={90} strokeWidth={1} className="group-hover:scale-110 transition-transform" />}
                    {isAudio && <Headphones size={90} strokeWidth={1} className="group-hover:scale-110 transition-transform" />}
                    {isInput && <MousePointer2 size={90} strokeWidth={1} className="group-hover:scale-110 transition-transform" />}
                    {!isMonitor && !isAudio && !isInput && <Package size={90} strokeWidth={1} className="group-hover:scale-110 transition-transform" />}
                  </div>

                  <h3 className="text-2xl font-bold tracking-tight mb-1">{product.name}</h3>
                  <p className="text-xs font-black text-white/30 uppercase tracking-[0.2em] mb-8">{product.stock} Units left</p>
                  
                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5">
                    <span className="text-3xl font-black text-indigo-500">${product.price.toFixed(0)}</span>
                    <button 
                      onClick={() => handleAddToCart(product)}
                      disabled={product.stock === 0}
                      className="bg-white text-black px-6 py-3 rounded-2xl font-black hover:bg-indigo-500 hover:text-white transition-all active:scale-95 disabled:bg-white/10 disabled:text-white/20"
                    >
                      ADD TO BAG
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* FIXED POSITION OVERLAY CART (The Fix) */}
        {isCartOpen && (
          <>
            {/* Background Dimmer Overlay */}
            <div 
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[50] animate-in fade-in duration-300"
              onClick={() => setIsCartOpen(false)}
            />
            
            {/* Sliding Drawer */}
            <aside className="fixed top-0 right-0 h-full w-full sm:w-[450px] bg-[#0f0f0f] border-l border-white/10 shadow-[-50px_0_100px_rgba(0,0,0,0.5)] p-10 z-[51] animate-in slide-in-from-right-full duration-500 flex flex-col">
              <div className="flex items-center justify-between mb-12">
                <h2 className="text-3xl font-black italic tracking-tighter">YOUR BAG</h2>
                <button 
                  onClick={() => setIsCartOpen(false)} 
                  className="h-12 w-12 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 transition"
                >
                  <X size={24} />
                </button>
              </div>

              {cartItems.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center text-white/20">
                  <ShoppingCart size={80} strokeWidth={1} className="mb-4" />
                  <p className="font-bold uppercase tracking-widest text-sm">Bag is Empty</p>
                </div>
              ) : (
                <>
                  <div className="flex-1 overflow-y-auto space-y-8 pr-2 custom-scrollbar">
                    {cartItems.map((item, idx) => {
                      const prod = products.find(p => p.id === item.product_id);
                      return (
                        <div key={idx} className="flex gap-6 group animate-in slide-in-from-right-10 duration-300" style={{ animationDelay: `${idx * 50}ms` }}>
                          <div className="h-24 w-24 bg-white/5 rounded-3xl flex items-center justify-center text-white/20 flex-shrink-0">
                            <Package size={40} />
                          </div>
                          <div className="flex-1 py-1">
                            <div className="flex justify-between items-start mb-3">
                              <h4 className="font-bold text-lg tracking-tight">{prod?.name || `Product ${item.product_id}`}</h4>
                              <button onClick={() => handleDeleteItem(item.product_id)} className="text-white/20 hover:text-rose-500 transition-colors">
                                <Trash2 size={18} />
                              </button>
                            </div>
                            <div className="flex justify-between items-center">
                              <div className="flex items-center gap-4 bg-white/5 rounded-xl p-1.5 border border-white/5">
                                <button onClick={() => handleUpdateQuantity(item.product_id, item.quantity - 1)} className="h-7 w-7 flex items-center justify-center bg-white/10 rounded-lg hover:bg-white/20 transition"><Minus size={12}/></button>
                                <span className="text-sm font-black w-4 text-center">{item.quantity}</span>
                                <button onClick={() => handleUpdateQuantity(item.product_id, item.quantity + 1)} className="h-7 w-7 flex items-center justify-center bg-white/10 rounded-lg hover:bg-white/20 transition"><Plus size={12}/></button>
                              </div>
                              <span className="font-black text-indigo-500 text-lg">${((prod?.price || 0) * item.quantity).toFixed(2)}</span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-auto pt-10 border-t border-white/10">
                    <div className="flex justify-between items-center mb-8">
                      <span className="text-white/30 font-bold uppercase tracking-widest text-xs">Subtotal</span>
                      <span className="text-4xl font-black text-white">${cartTotal.toFixed(2)}</span>
                    </div>
                    <button 
                      onClick={handleCheckout}
                      className="w-full bg-indigo-600 text-white font-black py-6 rounded-[2rem] flex items-center justify-center gap-4 hover:bg-indigo-700 active:scale-[0.98] transition-all shadow-2xl shadow-indigo-600/20"
                    >
                      <CreditCard size={24} />
                      CHECKOUT NOW
                    </button>
                  </div>
                </>
              )}
            </aside>
          </>
        )}
      </main>
    </div>
  );
}

export default App;