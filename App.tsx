
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  ShoppingBag, Heart, Search, Menu, X, Instagram, Phone, Truck,
  CheckCircle, MapPin, ShoppingBasket, ChevronLeft, 
  ChevronRight, Eye, Settings, MessageCircle, Trash2, ArrowRight, 
  Zap, Globe, SlidersHorizontal, LayoutDashboard, Package, LogOut, Plus, Edit, Save, Loader2, Ticket, ShieldCheck, CreditCard,
  Image as ImageIcon, BarChart3, Tag, Users, AlertCircle, Check, Upload, Calendar
} from 'lucide-react';
import { createClient } from '@supabase/supabase-js';
import { Product, CartItem, Order, OrderStatus, Coupon, SizeStock } from './types';
import { CATEGORIES, JORDAN_CITIES, DUMMY_PRODUCTS } from './constants';

// --- Supabase Configuration ---
const supabaseUrl = 'https://zdpmfportgxwttmrhhwr.supabase.co';
const supabaseAnonKey = 'sb_publishable_dEAlsD-rH1msokWdbs9P7g_DrDWXoPN';
const supabase = createClient(supabaseUrl, supabaseAnonKey);

const translations = {
  ar: {
    welcome_marquee: "مرحباً بكم في TaliaMode7 ✨ | نحن صفحة متخصصة بأفخم الماركات التركية | الفيديوهات من تصويرنا الخاص | لا يوجد تبديل أو ترجيع | الدفع عند الاستلام | 0798739259 📞",
    hero_title: "فخامة الماركات التركية بين يديكِ",
    hero_desc: "تألقي بأحدث صيحات الموضة التركية المختارة بعناية لتناسب ذوقكِ الرفيع.",
    shop_now: "ابدئي التسوق",
    add_to_cart: "إضافة للسلة",
    buy_now: "إتمام الطلب الآن",
    search_placeholder: "ابحثي عن أناقتكِ...",
    select_size: "اختاري المقاس:",
    latest: "وصل حديثاً ✨",
    marquee_text: "✨ تشكيلة تركية حصرية ✨ خصومات تصل إلى 30% ✨ جودة ملكية مضمونة ✨ توصيل سريع لجميع المحافظات ✨",
    wishlist_title: "قائمة الأمنيات ✨",
    cart_title: "حقيبة التسوق الفاخرة 🛍️",
    order_details: "ملخص الطلب",
    submit_order: "تأكيد الطلب (الدفع عند الاستلام)",
    admin_login: "دخول الإدارة",
    empty_cart: "حقيبة التسوق فارغة حالياً..",
    full_name: "الاسم الكامل",
    phone: "رقم الهاتف",
    address: "العنوان بالتفصيل",
    footer_about: "TaliaMode7 وجهتكم الأولى للأناقة التركية في الأردن.",
    about_us: "من نحن",
    privacy: "سياسة الخصوصية",
    contact_info: "للتواصل:"
  },
  en: {
    welcome_marquee: "Welcome to TaliaMode7 ✨ | Premium Turkish Brands | 0798739259 📞",
    hero_title: "Luxury Turkish Fashion",
    hero_desc: "Selected Turkish designs for your elegant taste.",
    shop_now: "Start Shopping",
    add_to_cart: "Add to Cart",
    buy_now: "Checkout Now",
    search_placeholder: "Search...",
    select_size: "Size:",
    latest: "New Arrivals ✨",
    marquee_text: "✨ Exclusive Turkish Collection ✨ Up to 30% OFF ✨ Royal Quality Guaranteed ✨ Fast Delivery ✨",
    wishlist_title: "Wishlist ✨",
    cart_title: "Luxury Shopping Bag 🛍️",
    order_details: "Order Summary",
    submit_order: "Confirm Order (COD)",
    admin_login: "Admin Login",
    empty_cart: "Your bag is empty..",
    full_name: "Full Name",
    phone: "Phone Number",
    address: "Full Address",
    footer_about: "TaliaMode7 is your premier destination for Turkish elegance in Jordan.",
    about_us: "About Us",
    privacy: "Privacy Policy",
    contact_info: "Contact:"
  }
};

// --- Sub-Components ---

const ProductCard = ({ product, t, lang, onAddToCart, onToggleWishlist, isWishlisted, onView }: any) => (
  <div className="group relative bg-white rounded-[2.5rem] overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-500 animate-fade-in">
    <div className="relative aspect-[3/4] overflow-hidden cursor-pointer" onClick={onView}>
      <img src={product.images?.[0]} alt={product.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
      {product.is_new && <span className="absolute top-4 right-4 bg-pink-600 text-white text-[8px] px-3 py-1 rounded-full font-black shadow-lg">NEW</span>}
      <button onClick={(e) => { e.stopPropagation(); onToggleWishlist(product); }} className="absolute top-4 left-4 p-2.5 bg-white/90 rounded-full shadow-lg hover:scale-110 transition-all text-gray-900 z-10">
        <Heart size={18} fill={isWishlisted ? "#db2777" : "none"} className={isWishlisted ? "text-pink-600" : ""} />
      </button>
    </div>
    <div className="p-6 text-right">
      <h3 className="font-black text-gray-900 truncate text-lg mb-1">{product.name}</h3>
      <div className="flex justify-between items-center mt-4">
         <div className="flex flex-col">
            <span className="text-xl font-black text-pink-600">{product.price} <span className="text-xs">د.أ</span></span>
            {product.is_sale && <span className="text-xs text-gray-400 line-through font-bold">{product.price + 10} د.أ</span>}
         </div>
         <button onClick={(e) => { e.stopPropagation(); onView(); }} className="w-10 h-10 pink-gradient text-white rounded-xl flex items-center justify-center shadow-lg hover:scale-110 transition-all">
            <ShoppingBasket size={20} />
         </button>
      </div>
    </div>
  </div>
);

const ProductDetailModal = ({ product, onClose, onAddToCart, onBuyNow, onToggleWishlist, isWishlisted, t, lang }: any) => {
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[0] || '');
  const [activeImg, setActiveImg] = useState(0);
  return (
    <div className="fixed inset-0 z-[300] flex items-center justify-center p-4 md:p-10 animate-fade-in">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-md" onClick={onClose}></div>
      <div className="relative bg-white w-full max-w-6xl rounded-[3rem] overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh] overflow-y-auto">
        <button onClick={onClose} className="absolute top-6 left-6 p-3 bg-white/20 hover:bg-white/40 text-white rounded-full z-20 transition-all"><X size={24}/></button>
        <div className="md:w-1/2 relative bg-gray-50 flex flex-col">
           <div className="flex-grow aspect-[4/5] overflow-hidden">
             <img src={product.images?.[activeImg]} className="w-full h-full object-cover transition-all" alt="" />
           </div>
           <div className="p-4 flex gap-2 overflow-x-auto bg-white/50">
              {product.images?.map((img: string, i: number) => (
                <button key={i} onClick={() => setActiveImg(i)} className={`w-16 h-20 rounded-lg overflow-hidden border-2 ${activeImg === i ? 'border-pink-600 scale-105' : 'border-transparent opacity-60'}`}>
                  <img src={img} className="w-full h-full object-cover" alt="" />
                </button>
              ))}
           </div>
        </div>
        <div className="md:w-1/2 p-8 md:p-12 text-right flex flex-col">
           <h2 className="text-3xl md:text-5xl font-black mb-6">{product.name}</h2>
           <p className="text-4xl font-black text-pink-600 mb-8">{product.price} د.أ</p>
           <p className="text-gray-500 font-bold mb-10 text-lg leading-relaxed">{product.description}</p>
           <div className="mb-10">
              <p className="text-xs font-black text-gray-400 mb-4 tracking-widest">{t.select_size}</p>
              <div className="flex flex-wrap justify-end gap-3">
                 {product.sizes?.map((sz: string) => (
                    <button key={sz} onClick={() => setSelectedSize(sz)} className={`min-w-[4rem] h-14 rounded-2xl font-black transition-all border-2 ${selectedSize === sz ? 'bg-gray-900 text-white border-gray-900' : 'bg-white text-gray-400 border-gray-100'}`}>{sz}</button>
                 ))}
              </div>
           </div>
           <div className="mt-auto grid grid-cols-1 md:grid-cols-2 gap-4">
              <button onClick={() => { onAddToCart(product, selectedSize); onClose(); }} className="py-6 border-2 border-gray-900 rounded-[1.5rem] font-black hover:bg-gray-900 hover:text-white transition-all">{t.add_to_cart}</button>
              <button onClick={() => { onAddToCart(product, selectedSize); onBuyNow(); onClose(); }} className="py-6 pink-gradient text-white rounded-[1.5rem] font-black shadow-xl hover:scale-105 transition-all">{t.buy_now}</button>
           </div>
        </div>
      </div>
    </div>
  );
};

// --- Admin Section ---

const AdminSidebar = ({ activeTab, setTab, onLogout }: any) => (
  <aside className="w-72 h-screen fixed top-0 right-0 bg-[#0a0a0a] text-white p-8 flex flex-col z-[150] shadow-2xl">
    <div className="mb-12 px-4 border-b border-white/5 pb-8 text-center">
      <h2 className="text-2xl font-playfair font-black text-pink-500 mb-2">Talia Dashboard</h2>
    </div>
    <nav className="flex-grow space-y-3">
      {[{ id: 'stats', label: 'الإحصائيات', icon: BarChart3 }, { id: 'orders', label: 'الطلبات', icon: Package }, { id: 'products', label: 'المنتجات', icon: ShoppingBag }, { id: 'coupons', label: 'الكوبونات', icon: Ticket }].map(item => (
        <button key={item.id} onClick={() => setTab(item.id)} className={`w-full flex items-center gap-4 p-4 rounded-2xl font-bold transition-all ${activeTab === item.id ? 'bg-pink-600 text-white' : 'text-gray-400 hover:bg-white/5'}`}>
          <item.icon size={20} /> {item.label}
        </button>
      ))}
    </nav>
    <button onClick={onLogout} className="flex items-center gap-4 p-4 text-red-400 font-bold hover:bg-red-400/10 rounded-2xl transition-all"><LogOut size={20} /> خروج</button>
  </aside>
);

const ProductForm = ({ onSave, initialData, onCancel }: any) => {
  const [formData, setFormData] = useState<any>(initialData || { name: '', price: 0, description: '', category: '', images: [], sizes: ['S', 'M', 'L'] });
  const [isUploading, setIsUploading] = useState(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files?.length) return;
    setIsUploading(true);
    const files = Array.from(e.target.files);
    for (const file of files) {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        setFormData((prev: any) => ({ ...prev, images: [...prev.images, reader.result as string] }));
        if (file === files[files.length - 1]) setIsUploading(false);
      };
    }
  };

  return (
    <div className="bg-white p-10 rounded-[3rem] shadow-2xl space-y-8 animate-fade-in text-right max-w-5xl mx-auto border">
      <div className="flex justify-between items-center mb-10 border-b pb-6">
        <h3 className="text-3xl font-black">{initialData ? 'تعديل قطعة' : 'إضافة قطعة ملكية جديدة'}</h3>
        <button onClick={onCancel} className="p-3 bg-gray-50 rounded-full text-gray-400"><X/></button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <input placeholder="اسم القطعة" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full p-5 rounded-2xl bg-gray-50 border-none font-bold" />
        <input placeholder="السعر" type="number" value={formData.price} onChange={e => setFormData({...formData, price: Number(e.target.value)})} className="w-full p-5 rounded-2xl bg-gray-50 border-none font-bold" />
      </div>
      <div className="space-y-6">
        <label className="text-xs font-black uppercase text-gray-400">صور القطعة (يمكنك رفع عدة صور وشوفها فوراً)</label>
        <div className="flex flex-wrap gap-4 p-8 bg-gray-50 rounded-[3rem] border-2 border-dashed">
          {formData.images?.map((url: string, idx: number) => (
            <div key={idx} className="relative w-32 h-40 rounded-2xl overflow-hidden shadow-lg">
              <img src={url} className="w-full h-full object-cover" alt="" />
              <button onClick={() => setFormData((p: any) => ({ ...p, images: p.images.filter((_: any, i: number) => i !== idx) }))} className="absolute inset-0 bg-red-500/80 text-white flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity"><Trash2/></button>
            </div>
          ))}
          <label className="w-32 h-40 border-4 border-dashed border-gray-200 rounded-3xl flex flex-col items-center justify-center cursor-pointer hover:bg-white transition-all">
            {isUploading ? <Loader2 className="animate-spin text-pink-600" /> : <><Upload size={32} /><span className="text-[10px] font-black mt-2">إضافة صور</span></>}
            <input type="file" multiple className="hidden" onChange={handleFileChange} />
          </label>
        </div>
      </div>
      <button onClick={() => onSave(formData)} className="w-full py-5 pink-gradient text-white rounded-[2rem] font-black text-xl shadow-xl">حفظ القطعة</button>
    </div>
  );
};

const CouponForm = ({ onSave, onCancel }: any) => {
  const [formData, setFormData] = useState({ code: '', discount_percent: 0, is_active: true });
  return (
    <div className="bg-white p-10 rounded-[3rem] shadow-2xl space-y-8 animate-fade-in text-right border max-w-xl mx-auto">
      <h3 className="text-2xl font-black mb-8">إنشاء كوبون خصم ملكي</h3>
      <input placeholder="كود الكوبون" value={formData.code} onChange={e => setFormData({...formData, code: e.target.value.toUpperCase()})} className="w-full p-5 rounded-2xl bg-gray-50 font-black text-2xl text-center uppercase" />
      <input placeholder="نسبة الخصم %" type="number" value={formData.discount_percent} onChange={e => setFormData({...formData, discount_percent: Number(e.target.value)})} className="w-full p-5 rounded-2xl bg-gray-50 font-bold" />
      <button onClick={() => onSave(formData)} className="w-full py-5 pink-gradient text-white rounded-[1.5rem] font-black text-xl shadow-xl">تفعيل الكوبون</button>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [lang, setLang] = useState<'ar' | 'en'>(() => (localStorage.getItem('talia_lang') as 'ar' | 'en') || 'ar');
  const [page, setPage] = useState<'home' | 'shop' | 'wishlist' | 'cart' | 'admin' | 'login'>('home');
  const [adminTab, setAdminTab] = useState<'stats' | 'orders' | 'products' | 'coupons'>('stats');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [products, setProducts] = useState<any[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<any[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<any | null>(null);
  const [user, setUser] = useState<any>(null);
  const [orders, setOrders] = useState<any[]>([]);
  const [coupons, setCoupons] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [editingProduct, setEditingProduct] = useState<any | null>(null);
  const [isAddingProduct, setIsAddingProduct] = useState(false);
  const [isAddingCoupon, setIsAddingCoupon] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('جميع المنتجات');

  const t = translations[lang];

  useEffect(() => {
    fetchData();
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    supabase.auth.onAuthStateChange((_, session) => {
      setUser(session?.user ?? null);
      if (session?.user) { fetchOrders(); fetchCoupons(); }
    });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const fetchData = async () => {
    setLoading(true);
    const { data } = await supabase.from('products').select('*').order('created_at', { ascending: false });
    setProducts(data && data.length > 0 ? data : (DUMMY_PRODUCTS as any));
    setLoading(false);
  };

  const fetchOrders = async () => {
    const { data } = await supabase.from('orders').select('*').order('created_at', { ascending: false });
    if (data) setOrders(data);
  };

  const fetchCoupons = async () => {
    const { data } = await supabase.from('coupons').select('*').order('created_at', { ascending: false });
    if (data) setCoupons(data);
  };

  const toggleLang = () => {
    const next = lang === 'ar' ? 'en' : 'ar';
    setLang(next);
    localStorage.setItem('talia_lang', next);
  };

  const addToCart = (product: any, size: string) => {
    const s = size || (product.sizes?.[0] || 'Standard');
    setCart(prev => {
      const exists = prev.find(i => i.id === product.id && i.selectedSize === s);
      if (exists) return prev.map(i => i.id === product.id && i.selectedSize === s ? { ...i, cartQuantity: i.cartQuantity + 1 } : i);
      return [...prev, { ...product, selectedSize: s, cartQuantity: 1 } as any];
    });
  };

  // --- Fix: Added handleLogin and handlePlaceOrder functions ---
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const { error } = await supabase.auth.signInWithPassword({
      email: loginData.email,
      password: loginData.password,
    });
    if (error) {
      alert('فشل تسجيل الدخول: ' + error.message);
    } else {
      setPage('admin');
    }
  };

  const handlePlaceOrder = async (orderData: any) => {
    if (!orderData.name || !orderData.phone || !orderData.address) {
      alert('يرجى ملء جميع البيانات المطلوبة');
      return;
    }
    const { error } = await supabase.from('orders').insert([{
      customer_name: orderData.name,
      customer_phone: orderData.phone,
      city: orderData.city,
      address: orderData.address,
      items: orderData.items,
      total: orderData.total,
      status: 'قيد الانتظار'
    }]);

    if (!error) {
      alert('تم استلام طلبك بنجاح! سنتواصل معك قريباً لتأكيد الطلب ✨');
      setCart([]);
      setPage('home');
      fetchOrders();
    } else {
      console.error(error);
      alert('حدث خطأ أثناء إتمام الطلب، يرجى المحاولة لاحقاً');
    }
  };

  const filteredProducts = useMemo(() => products.filter(p => {
    const matchCat = selectedCategory === 'جميع المنتجات' || p.category === selectedCategory;
    const matchSearch = p.name?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  }), [products, selectedCategory, searchQuery]);

  if (loading) return <div className="h-screen flex items-center justify-center text-pink-600 animate-pulse text-3xl font-playfair font-black">TaliaMode7</div>;

  return (
    <div className={`min-h-screen bg-white ${lang === 'en' ? 'font-sans' : 'font-tajawal'}`}>
      {page !== 'admin' && (
        <header className={`fixed top-0 w-full z-[200] transition-all duration-500 glass-header border-b border-gray-100 ${isScrolled ? 'py-2 shadow-md' : 'py-6'}`}>
          <div className="container mx-auto px-6 flex items-center justify-between">
            <div className="flex-1 flex items-center gap-4">
              <button onClick={() => setIsMobileMenuOpen(true)} className="p-2 lg:hidden"><Menu size={28}/></button>
              <div className="hidden lg:flex relative w-64">
                <Search size={18} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input placeholder={t.search_placeholder} value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="w-full py-3 pr-10 rounded-full bg-gray-50 text-xs font-bold border-none" />
              </div>
            </div>
            <div className="flex flex-col items-center cursor-pointer" onClick={() => setPage('home')}>
              <h1 className={`font-playfair font-black transition-all ${isScrolled ? 'text-2xl' : 'text-4xl md:text-5xl'}`}>TaliaMode7</h1>
              {!isScrolled && <span className="text-[10px] uppercase font-black text-pink-500 tracking-[0.4em]">Boutique Luxury</span>}
            </div>
            <div className="flex-1 flex items-center justify-end gap-3 md:gap-6">
              <button onClick={toggleLang} className="w-10 h-10 flex items-center justify-center font-black text-xs hover:bg-gray-50 rounded-full border border-gray-100 transition-all">{lang === 'ar' ? 'EN' : 'AR'}</button>
              <button onClick={() => setPage('wishlist')} className="relative p-2"><Heart size={24} fill={wishlist.length > 0 ? "#db2777" : "none"} /></button>
              <button onClick={() => setPage('cart')} className="relative p-2"><ShoppingBag size={24}/>{cart.length > 0 && <span className="absolute top-0 right-0 bg-pink-600 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-black">{cart.length}</span>}</button>
            </div>
          </div>
        </header>
      )}

      <main className={page === 'admin' ? 'pr-72 min-h-screen bg-gray-50/50' : `pt-32`}>
        {page === 'home' && (
          <div className="animate-fade-in">
            <section className="relative h-[70vh] flex items-center justify-center overflow-hidden mx-4 md:mx-10 rounded-[3rem] shadow-2xl">
              <img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2000" className="absolute inset-0 w-full h-full object-cover" alt="" />
              <div className="absolute inset-0 bg-black/40"></div>
              <div className="relative z-10 text-center px-4 animate-slide-up">
                <h1 className="text-4xl md:text-7xl font-black text-white leading-tight mb-8">{t.hero_title}</h1>
                <button onClick={() => setPage('shop')} className="px-16 py-5 pink-gradient text-white rounded-full font-black text-xl shadow-2xl hover:scale-110 active:scale-95 transition-all">{t.shop_now}</button>
              </div>
            </section>
            
            <section className="container mx-auto px-6 py-24">
              <div className="flex items-center gap-6 mb-12 border-b border-gray-100 pb-8 overflow-hidden">
                <h2 className="text-3xl md:text-5xl font-black whitespace-nowrap">{t.latest}</h2>
                <div className="flex-grow overflow-hidden relative h-10 flex items-center bg-pink-50 rounded-2xl px-4">
                   <div className="animate-marquee-fast whitespace-nowrap text-pink-600 font-bold text-sm">
                      {t.marquee_text} &nbsp;&nbsp; {t.marquee_text}
                   </div>
                </div>
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-12">
                {filteredProducts.slice(0, 8).map(p => <ProductCard key={p.id} product={p} t={t} lang={lang} onAddToCart={addToCart} onToggleWishlist={() => setWishlist(prev => prev.some(w => w.id === p.id) ? prev.filter(w => w.id !== p.id) : [...prev, p])} isWishlisted={wishlist.some(w => w.id === p.id)} onView={() => setSelectedProduct(p)} />)}
              </div>
            </section>
          </div>
        )}

        {page === 'shop' && (
          <div className="container mx-auto px-6 py-10 flex flex-col lg:flex-row gap-12">
            <aside className="lg:w-80 flex-shrink-0">
               <div className="sticky top-44 space-y-2">
                  {['جميع المنتجات', ...CATEGORIES].map(cat => (
                    <button key={cat} onClick={() => setSelectedCategory(cat)} className={`w-full text-right p-4 rounded-2xl font-bold transition-all ${selectedCategory === cat ? 'bg-pink-600 text-white shadow-xl' : 'hover:bg-pink-50'}`}>{cat}</button>
                  ))}
               </div>
            </aside>
            <div className="flex-grow">
               <h2 className="text-4xl font-black mb-12">{selectedCategory}</h2>
               <div className="grid grid-cols-2 lg:grid-cols-3 gap-8">
                 {filteredProducts.map(p => <ProductCard key={p.id} product={p} t={t} lang={lang} onAddToCart={addToCart} isWishlisted={wishlist.some(w => w.id === p.id)} onView={() => setSelectedProduct(p)} onToggleWishlist={() => setWishlist(prev => prev.some(w => w.id === p.id) ? prev.filter(w => w.id !== p.id) : [...prev, p])} />)}
               </div>
            </div>
          </div>
        )}

        {page === 'admin' && user && (
          <div className="flex">
            <AdminSidebar activeTab={adminTab} setTab={setAdminTab} onLogout={() => { supabase.auth.signOut(); setPage('home'); }} />
            <div className="flex-grow p-12 overflow-x-hidden">
              {adminTab === 'stats' && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 animate-fade-in">
                  <div className="bg-white p-10 rounded-[3rem] shadow-xl flex items-center justify-between border">
                    <div className="p-5 bg-pink-50 text-pink-600 rounded-2xl"><Package size={40}/></div>
                    <div className="text-left"><p className="text-gray-400 font-black text-xs uppercase mb-1">المنتجات</p><h4 className="text-5xl font-black">{products.length}</h4></div>
                  </div>
                  <div className="bg-white p-10 rounded-[3rem] shadow-xl flex items-center justify-between border">
                    <div className="p-5 bg-blue-50 text-blue-600 rounded-2xl"><ShoppingBag size={40}/></div>
                    <div className="text-left"><p className="text-gray-400 font-black text-xs uppercase mb-1">الطلبات</p><h4 className="text-5xl font-black">{orders.length}</h4></div>
                  </div>
                  <div className="bg-white p-10 rounded-[3rem] shadow-xl flex items-center justify-between border">
                    <div className="p-5 bg-green-50 text-green-600 rounded-2xl"><BarChart3 size={40}/></div>
                    <div className="text-left"><p className="text-gray-400 font-black text-xs uppercase mb-1">المبيعات</p><h4 className="text-4xl font-black">{orders.reduce((a, b) => a + b.total, 0)} <span className="text-lg">د.أ</span></h4></div>
                  </div>
                </div>
              )}
              {adminTab === 'orders' && (
                <div className="space-y-8 animate-fade-in">
                   <h2 className="text-3xl font-black mb-8">إدارة الطلبات</h2>
                   {orders.map(order => (
                     <div key={order.id} className="bg-white p-10 rounded-[3rem] shadow-sm border border-gray-100 flex flex-col md:flex-row gap-12 items-start">
                        <div className="flex-grow w-full">
                           <h4 className="text-2xl font-black mb-2">{order.customer_name} - {order.status}</h4>
                           <p className="text-gray-400 font-bold mb-4">{order.customer_phone}</p>
                           <p className="p-4 bg-gray-50 rounded-xl font-bold">{order.city} - {order.address}</p>
                           <div className="mt-8 flex justify-between items-center border-t pt-6">
                              <p className="text-3xl font-black text-pink-600">{order.total} د.أ</p>
                              <div className="flex gap-2">
                                {['قيد الانتظار', 'مقبول', 'قيد التوصيل', 'تم التسليم'].map(st => (
                                  <button key={st} onClick={async () => { await supabase.from('orders').update({ status: st }).eq('id', order.id); fetchOrders(); }} className={`px-4 py-2 rounded-xl text-[10px] font-black transition-all ${order.status === st ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-400'}`}>{st}</button>
                                ))}
                              </div>
                           </div>
                        </div>
                     </div>
                   ))}
                </div>
              )}
              {adminTab === 'products' && (
                <div className="animate-fade-in">
                  {isAddingProduct || editingProduct ? (
                    <ProductForm initialData={editingProduct} onCancel={() => { setIsAddingProduct(false); setEditingProduct(null); }} onSave={async (p: any) => { 
                      const { error } = editingProduct ? await supabase.from('products').update(p).eq('id', editingProduct.id) : await supabase.from('products').insert([p]);
                      if (!error) { alert('تم الحفظ بنجاح 🎉'); setEditingProduct(null); setIsAddingProduct(false); fetchData(); }
                    }} />
                  ) : (
                    <div className="space-y-12">
                       <div className="flex justify-between items-center">
                          <h2 className="text-3xl font-black">المنتجات</h2>
                          <button onClick={() => setIsAddingProduct(true)} className="px-10 py-5 pink-gradient text-white rounded-2xl font-black shadow-xl flex items-center gap-2"><Plus/> إضافة منتج</button>
                       </div>
                       <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                         {products.map(p => (
                           <div key={p.id} className="bg-white p-6 rounded-[2.5rem] border group relative">
                              <img src={p.images?.[0]} className="w-full aspect-square object-cover rounded-2xl mb-4" />
                              <h4 className="font-black truncate">{p.name}</h4>
                              <div className="flex gap-2 mt-4">
                                 <button onClick={() => setEditingProduct(p)} className="p-2 bg-blue-50 text-blue-600 rounded-xl"><Edit size={16}/></button>
                                 <button onClick={async () => { if(confirm('حذف؟')) { await supabase.from('products').delete().eq('id', p.id); fetchData(); } }} className="p-2 bg-red-50 text-red-600 rounded-xl"><Trash2 size={16}/></button>
                              </div>
                           </div>
                         ))}
                       </div>
                    </div>
                  )}
                </div>
              )}
              {adminTab === 'coupons' && (
                <div className="animate-fade-in">
                  {isAddingCoupon ? (
                    <CouponForm onCancel={() => setIsAddingCoupon(false)} onSave={async (c: any) => { await supabase.from('coupons').insert([c]); setIsAddingCoupon(false); fetchCoupons(); }} />
                  ) : (
                    <div className="space-y-12">
                       <div className="flex justify-between items-center"><h2 className="text-3xl font-black">الكوبونات</h2><button onClick={() => setIsAddingCoupon(true)} className="px-10 py-5 bg-gray-900 text-white rounded-2xl font-black shadow-xl flex items-center gap-2"><Plus/> إضافة كوبون</button></div>
                       <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                         {coupons.map(c => (
                           <div key={c.code} className="bg-white p-10 rounded-[3rem] border shadow-sm relative overflow-hidden">
                              <div className="absolute top-0 right-0 w-3 h-full bg-pink-600"></div>
                              <h4 className="text-3xl font-black tracking-widest text-gray-900 uppercase mb-4">{c.code}</h4>
                              <p className="text-2xl font-black text-pink-600 mb-6">{c.discount_percent}% خصم</p>
                              <button onClick={async () => { if(confirm('حذف؟')) { await supabase.from('coupons').delete().eq('code', c.code); fetchCoupons(); } }} className="text-red-400"><Trash2/></button>
                           </div>
                         ))}
                       </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {page === 'login' && (
          <div className="container mx-auto px-6 py-32 flex justify-center">
             <form onSubmit={handleLogin} className="w-full max-w-md bg-white p-12 rounded-[3.5rem] shadow-2xl border">
                <h2 className="text-4xl font-black mb-8 text-center">{t.admin_login}</h2>
                <div className="space-y-6">
                  <input type="email" placeholder="Email" required value={loginData.email} onChange={e => setLoginData({...loginData, email: e.target.value})} className="w-full p-5 rounded-2xl bg-gray-50 border-none font-bold" />
                  <input type="password" placeholder="Password" required value={loginData.password} onChange={e => setLoginData({...loginData, password: e.target.value})} className="w-full p-5 rounded-2xl bg-gray-50 border-none font-bold" />
                  <button type="submit" className="w-full py-5 pink-gradient text-white rounded-[1.5rem] font-black text-xl shadow-xl hover:scale-105 transition-all">فتح الخزنة</button>
                </div>
             </form>
          </div>
        )}

        {page === 'cart' && <CartPage cart={cart} setCart={setCart} onPlaceOrder={handlePlaceOrder} setPage={setPage} t={t} lang={lang} />}
        {page === 'wishlist' && <WishlistPage wishlist={wishlist} t={t} onToggleWishlist={p => setWishlist(prev => prev.some(w => w.id === p.id) ? prev.filter(w => w.id !== p.id) : [...prev, p])} onAddToCart={addToCart} setSelectedProduct={setSelectedProduct} setPage={setPage} lang={lang} />}
      </main>

      {page !== 'admin' && (
        <footer className="bg-[#0a0a0a] text-white pt-24 pb-12 mt-20 border-t-[8px] border-pink-600">
           <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-16 text-right">
            <div><h2 className="text-3xl font-playfair font-black text-pink-500 mb-8">TaliaMode7</h2><p className="text-gray-400 text-sm font-bold">{t.footer_about}</p></div>
            <div><h3 className="text-xl font-black mb-8 border-r-4 border-pink-600 pr-4">{t.about_us}</h3><ul className="space-y-4 text-gray-400 text-sm font-bold"><li>{t.privacy}</li></ul></div>
            <div><h3 className="text-xl font-black mb-8 border-r-4 border-pink-600 pr-4">الإدارة</h3><button onClick={() => setPage('login')} className="text-gray-400 hover:text-pink-600 font-bold flex items-center gap-2"><Settings size={18}/> دخول الإدارة</button></div>
            <div><h3 className="text-xl font-black mb-8 border-r-4 border-pink-600 pr-4">{t.contact_info}</h3><div className="flex flex-col gap-4 text-gray-400 font-bold"><div className="flex items-center gap-4 justify-end"><span>0798739259</span><div className="p-2 bg-pink-600 rounded-lg text-white"><Phone size={18}/></div></div></div></div>
          </div>
        </footer>
      )}

      {selectedProduct && <ProductDetailModal product={selectedProduct} onClose={() => setSelectedProduct(null)} onAddToCart={addToCart} onBuyNow={() => setPage('cart')} onToggleWishlist={() => setWishlist(prev => prev.some(w => w.id === selectedProduct.id) ? prev.filter(w => w.id !== selectedProduct.id) : [...prev, selectedProduct])} isWishlisted={wishlist.some(w => w.id === selectedProduct.id)} t={t} lang={lang} />}
      <a href="https://wa.me/962798739259" target="_blank" className="fixed bottom-8 right-8 w-14 h-14 bg-green-500 text-white rounded-full flex items-center justify-center shadow-2xl z-[200] hover:scale-110 transition-all"><MessageCircle size={28} /></a>
    </div>
  );
}

const WishlistPage = ({ wishlist, t, onToggleWishlist, onAddToCart, setSelectedProduct, lang }: any) => (
  <div className="container mx-auto px-6 py-10 animate-fade-in text-right">
    <h2 className="text-4xl font-black mb-16 text-center">{t.wishlist_title}</h2>
    {wishlist.length === 0 ? <p className="text-center opacity-30 font-bold text-2xl">القائمة فارغة حالياً</p> : (
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
        {wishlist.map((p: any) => <ProductCard key={p.id} product={p} t={t} lang={lang} onAddToCart={onAddToCart} onToggleWishlist={onToggleWishlist} isWishlisted={true} onView={() => setSelectedProduct(p)} />)}
      </div>
    )}
  </div>
);

const CartPage = ({ cart, setCart, onPlaceOrder, setPage, t, lang }: any) => {
  const [formData, setFormData] = useState({ name: '', phone: '', city: 'عمان', address: '' });
  const subtotal = cart.reduce((acc: number, item: any) => acc + (item.price * item.cartQuantity), 0);
  if (cart.length === 0) return <div className="py-32 text-center font-black text-2xl">{t.empty_cart}</div>;
  return (
    <div className="container mx-auto px-6 py-10 animate-fade-in text-right">
       <h2 className="text-4xl font-black mb-16 text-center">{t.cart_title}</h2>
       <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-6">
             {cart.map((item: any, idx: number) => (
               <div key={idx} className="bg-white p-6 rounded-[2.5rem] border flex gap-6 items-center shadow-sm">
                  <img src={item.images?.[0]} className="w-24 h-32 object-cover rounded-xl" />
                  <div className="flex-grow">
                     <div className="flex justify-between">
                        <h3 className="font-black text-xl">{item.name}</h3>
                        <button onClick={() => setCart(cart.filter((_: any, i: number) => i !== idx))} className="text-red-300"><Trash2 size={18}/></button>
                     </div>
                     <p className="text-pink-600 font-black text-xl mt-2">{item.price} د.أ</p>
                     <p className="text-xs text-gray-400 font-bold mt-1">المقاس: {item.selectedSize} | الكمية: {item.cartQuantity}</p>
                  </div>
               </div>
             ))}
          </div>
          <div className="lg:col-span-5 bg-[#0a0a0a] text-white p-10 rounded-[3rem] shadow-2xl space-y-6">
             <h3 className="text-2xl font-black border-b border-white/10 pb-6 mb-4">{t.order_details}</h3>
             <div className="space-y-4">
                <input placeholder={t.full_name} value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full p-5 rounded-2xl bg-white/5 border border-white/10 font-bold" />
                <input placeholder={t.phone} value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full p-5 rounded-2xl bg-white/5 border border-white/10 font-bold" />
                <select value={formData.city} onChange={e => setFormData({...formData, city: e.target.value})} className="w-full p-5 rounded-2xl bg-white/5 border border-white/10 font-bold appearance-none">
                   {JORDAN_CITIES.map(c => <option key={c.name} value={c.name} className="text-black">{c.name}</option>)}
                </select>
                <textarea placeholder={t.address} value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} className="w-full p-5 rounded-2xl bg-white/5 border border-white/10 font-bold h-24" />
                <div className="flex justify-between text-3xl font-black text-pink-500 pt-8"><span>الإجمالي:</span><span>{subtotal + 3} د.أ</span></div>
                <button onClick={() => onPlaceOrder({...formData, total: subtotal + 3, shipping_cost: 3, items: cart})} className="w-full py-6 pink-gradient text-white rounded-[1.5rem] font-black text-xl shadow-xl mt-6">{t.submit_order}</button>
             </div>
          </div>
       </div>
    </div>
  );
};
