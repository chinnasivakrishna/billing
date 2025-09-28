import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { 
  Users, 
  ShoppingCart, 
  Package, 
  ImageIcon, 
  BarChart3, 
  Plus, 
  Edit, 
  Trash2, 
  Eye, 
  Download,
  Share,
  Moon,
  Sun,
  Menu,
  X,
  TrendingUp,
  TrendingDown,
  Calendar,
  Filter,
  Save,
  ArrowLeft,
  User,
  Lock,
  Mail,
  Phone,
  DollarSign,
  Award,
  Link,
  FileText,
  Image,
  ToggleLeft,
  ToggleRight,
  Activity,
  Star,
  Target,
  Zap,
  Globe,
  CheckCircle,
  AlertCircle,
  Sparkles,
  Crown,
  Shield,
  Leaf,
  Scissors,
  Sprout,
  Heart,
  Home,
  Shirt,
  BookOpen
} from 'lucide-react';

const AdminPortal = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState('analytics');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('');
  const [editingItem, setEditingItem] = useState(null);
  const [animationCounter, setAnimationCounter] = useState(0);
  const [loadingStates, setLoadingStates] = useState({});

  // Enhanced product categories
  const productCategories = {
    'Ayurvedic': {
      icon: Leaf,
      color: 'from-green-500 to-emerald-500',
      subcategories: ['Herbal Medicines', 'Ayurvedic Oils', 'Natural Supplements', 'Wellness Products', 'Traditional Remedies']
    },
    'Customatic': {
      icon: Scissors,
      color: 'from-purple-500 to-violet-500',
      subcategories: ['Custom Apparel', 'Personalized Gifts', 'Tailored Solutions', 'Bespoke Items', 'Made-to-Order']
    },
    'Agriculture': {
      icon: Sprout,
      color: 'from-lime-500 to-green-500',
      subcategories: ['Seeds & Plants', 'Organic Fertilizers', 'Farming Tools', 'Irrigation Systems', 'Crop Protection']
    },
    'Healthcare': {
      icon: Heart,
      color: 'from-red-500 to-pink-500',
      subcategories: ['Medical Devices', 'Health Supplements', 'Wellness Equipment', 'Personal Care', 'Therapeutic Products']
    },
    'Home & Living': {
      icon: Home,
      color: 'from-blue-500 to-cyan-500',
      subcategories: ['Home Decor', 'Furniture', 'Kitchen Appliances', 'Storage Solutions', 'Interior Design']
    },
    'Fashion': {
      icon: Shirt,
      color: 'from-pink-500 to-rose-500',
      subcategories: ['Ethnic Wear', 'Modern Clothing', 'Accessories', 'Footwear', 'Jewelry']
    },
    'Education': {
      icon: BookOpen,
      color: 'from-indigo-500 to-purple-500',
      subcategories: ['Online Courses', 'Books & Materials', 'Educational Tools', 'Skill Development', 'Certification Programs']
    }
  };

  // Animated counter effect - only run when logged in
  useEffect(() => {
    if (isLoggedIn) {
      const interval = setInterval(() => {
        setAnimationCounter(prev => prev + 1);
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [isLoggedIn]);

  // Enhanced product data with new categories
  const [products, setProducts] = useState([
    { id: 1, name: 'Ashwagandha Capsules', price: 899, points: 45, image: '🌿', description: 'Premium quality Ashwagandha for stress relief and energy boost', category: 'Ayurvedic', subcategory: 'Natural Supplements', stock: 150, rating: 4.8, sales: 245 },
    { id: 2, name: 'Custom Corporate T-Shirts', price: 499, points: 25, image: '👕', description: 'High-quality custom printed corporate apparel', category: 'Customatic', subcategory: 'Custom Apparel', stock: 80, rating: 4.7, sales: 189 },
    { id: 3, name: 'Organic Fertilizer Pack', price: 1299, points: 65, image: '🌱', description: 'Complete organic fertilizer solution for healthy crops', category: 'Agriculture', subcategory: 'Organic Fertilizers', stock: 200, rating: 4.9, sales: 156 },
    { id: 4, name: 'Digital Blood Pressure Monitor', price: 2499, points: 125, image: '💊', description: 'Advanced digital BP monitor with app connectivity', category: 'Healthcare', subcategory: 'Medical Devices', stock: 45, rating: 4.6, sales: 312 },
    { id: 5, name: 'Handcrafted Wooden Dining Table', price: 24999, points: 1250, image: '🪑', description: 'Beautiful handcrafted dining table from sustainable wood', category: 'Home & Living', subcategory: 'Furniture', stock: 12, rating: 4.9, sales: 28 },
    { id: 6, name: 'Traditional Silk Saree', price: 8999, points: 450, image: '🥻', description: 'Elegant traditional silk saree with intricate patterns', category: 'Fashion', subcategory: 'Ethnic Wear', stock: 35, rating: 4.8, sales: 98 },
    { id: 7, name: 'Digital Marketing Masterclass', price: 3999, points: 200, image: '📚', description: 'Comprehensive online course on digital marketing strategies', category: 'Education', subcategory: 'Online Courses', stock: 1000, rating: 4.7, sales: 543 },
    { id: 8, name: 'Brahmi Hair Oil', price: 599, points: 30, image: '🛢️', description: 'Traditional Brahmi oil for hair growth and scalp health', category: 'Ayurvedic', subcategory: 'Ayurvedic Oils', stock: 120, rating: 4.5, sales: 203 }
  ]);

  const [customers, setCustomers] = useState([
    { id: 1, name: 'Rajesh Kumar', mobile: '+91 98765 43210', email: 'rajesh@example.com', orders: 15, lastOrder: '2024-01-15', purchasedFrom: 'Website', status: 'Premium', joinDate: '2023-05-10', totalSpent: 45000, preferredCategory: 'Ayurvedic' },
    { id: 2, name: 'Priya Sharma', mobile: '+91 87654 32109', email: 'priya@example.com', orders: 8, lastOrder: '2024-01-14', purchasedFrom: 'Mobile App', status: 'Active', joinDate: '2023-08-22', totalSpent: 28000, preferredCategory: 'Fashion' },
    { id: 3, name: 'Amit Singh', mobile: '+91 76543 21098', email: 'amit@example.com', orders: 22, lastOrder: '2024-01-13', purchasedFrom: 'Website', status: 'VIP', joinDate: '2023-02-15', totalSpent: 78000, preferredCategory: 'Agriculture' },
    { id: 4, name: 'Sneha Patel', mobile: '+91 65432 10987', email: 'sneha@example.com', orders: 12, lastOrder: '2024-01-12', purchasedFrom: 'Mobile App', status: 'Active', joinDate: '2023-11-05', totalSpent: 32000, preferredCategory: 'Healthcare' },
    { id: 5, name: 'Vikram Reddy', mobile: '+91 54321 09876', email: 'vikram@example.com', orders: 18, lastOrder: '2024-01-10', purchasedFrom: 'Website', status: 'Premium', joinDate: '2023-04-18', totalSpent: 55000, preferredCategory: 'Home & Living' }
  ]);

  const [banners, setBanners] = useState([
    { id: 1, title: 'Ayurvedic Wellness Festival', text: 'Discover natural healing with up to 60% off on all Ayurvedic products', image: '🌿', link: '/ayurvedic-sale', active: true, priority: 1, clicks: 1250, impressions: 5600 },
    { id: 2, title: 'Custom Solutions for Business', text: 'Get personalized products tailored to your business needs', image: '🎨', link: '/custom-business', active: true, priority: 2, clicks: 890, impressions: 3400 },
    { id: 3, title: 'Organic Farming Revolution', text: 'Join the organic farming movement with our premium agricultural products', image: '🚜', link: '/organic-farming', active: false, priority: 3, clicks: 450, impressions: 2100 },
    { id: 4, title: 'Health & Wellness Month', text: 'Take care of your health with our comprehensive wellness products', image: '💚', link: '/wellness', active: true, priority: 4, clicks: 680, impressions: 2800 }
  ]);

  const [formData, setFormData] = useState({});
  const [filters, setFilters] = useState({
    customerStatus: '',
    productCategory: '',
    bannerStatus: '',
    sortBy: 'name',
    sortOrder: 'asc'
  });

  const analyticsData = {
    totalOrders: customers.reduce((sum, customer) => sum + customer.orders, 0),
    totalRevenue: customers.reduce((sum, customer) => sum + customer.totalSpent, 0),
    ordersShared: Math.floor(customers.reduce((sum, customer) => sum + customer.orders, 0) * 0.72),
    ordersDownloaded: Math.floor(customers.reduce((sum, customer) => sum + customer.orders, 0) * 0.86),
    activeUsers: customers.filter(c => c.status !== 'Inactive').length,
    conversionRate: 68.5,
    totalPoints: products.reduce((sum, product) => sum + (product.points * product.sales), 0),
    topCategories: [
      { name: 'Ayurvedic', orders: 448, percentage: 32, color: 'from-green-400 to-green-600' },
      { name: 'Education', orders: 543, percentage: 38, color: 'from-indigo-400 to-indigo-600' },
      { name: 'Healthcare', orders: 312, percentage: 22, color: 'from-red-400 to-red-600' },
      { name: 'Others', orders: 110, percentage: 8, color: 'from-gray-400 to-gray-600' }
    ],
    monthlyGrowth: [
      { month: 'Jan', orders: 45, revenue: 125000 },
      { month: 'Feb', orders: 52, revenue: 148000 },
      { month: 'Mar', orders: 38, revenue: 108000 },
      { month: 'Apr', orders: 65, revenue: 185000 },
      { month: 'May', orders: 58, revenue: 162000 },
      { month: 'Jun', orders: 72, revenue: 198000 }
    ]
  };


  const openModal = (type, item = null) => {
    setModalType(type);
    setEditingItem(item);
    setFormData(item || {});
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingItem(null);
    setFormData({});
  };

  const handleSave = () => {
    if (modalType === 'customer') {
      if (editingItem) {
        setCustomers(customers.map(c => c.id === editingItem.id ? { ...formData, id: editingItem.id } : c));
      } else {
        setCustomers([...customers, { 
          ...formData, 
          id: Date.now(), 
          orders: 0, 
          lastOrder: new Date().toISOString().split('T')[0],
          joinDate: new Date().toISOString().split('T')[0],
          totalSpent: 0,
          status: 'Active'
        }]);
      }
    } else if (modalType === 'product') {
      if (editingItem) {
        setProducts(products.map(p => p.id === editingItem.id ? { ...formData, id: editingItem.id } : p));
      } else {
        setProducts([...products, { 
          ...formData, 
          id: Date.now(),
          rating: 4.0,
          sales: 0
        }]);
      }
    } else if (modalType === 'banner') {
      if (editingItem) {
        setBanners(banners.map(b => b.id === editingItem.id ? { ...formData, id: editingItem.id } : b));
      } else {
        setBanners([...banners, { 
          ...formData, 
          id: Date.now(),
          clicks: 0,
          impressions: 0
        }]);
      }
    }
    closeModal();
  };

  const handleDelete = (type, id) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      if (type === 'customer') {
        setCustomers(customers.filter(c => c.id !== id));
      } else if (type === 'product') {
        setProducts(products.filter(p => p.id !== id));
      } else if (type === 'banner') {
        setBanners(banners.filter(b => b.id !== id));
      }
    }
  };

  const toggleBannerStatus = (id) => {
    setBanners(banners.map(banner => 
      banner.id === id ? { ...banner, active: !banner.active } : banner
    ));
  };

  const toggleTheme = () => setDarkMode(!darkMode);

  // Filter and sort functions
  const applyFilters = (items, type) => {
    let filtered = [...items];

    // Apply status/category filters
    if (type === 'customer' && filters.customerStatus) {
      filtered = filtered.filter(item => item.status === filters.customerStatus);
    }
    if (type === 'product' && filters.productCategory) {
      filtered = filtered.filter(item => item.category === filters.productCategory);
    }
    if (type === 'banner' && filters.bannerStatus !== '') {
      filtered = filtered.filter(item => item.active === (filters.bannerStatus === 'active'));
    }

    // Apply sorting
    filtered.sort((a, b) => {
      let aValue = a[filters.sortBy];
      let bValue = b[filters.sortBy];
      
      if (typeof aValue === 'string') {
        aValue = aValue.toLowerCase();
        bValue = bValue.toLowerCase();
      }
      
      if (filters.sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

    return filtered;
  };

  const clearFilters = () => {
    setFilters({
      customerStatus: '',
      productCategory: '',
      bannerStatus: '',
      sortBy: 'name',
      sortOrder: 'asc'
    });
  };

  // Isolated Login Form Component to prevent re-renders
  const LoginForm = React.memo(() => {
    const [localEmail, setLocalEmail] = useState('');
    const [localPassword, setLocalPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleLocalLogin = useCallback(() => {
      setIsLoading(true);
      
      setTimeout(() => {
        if (localEmail === 'admin@portal.com' && localPassword === 'admin2024') {
          setIsLoggedIn(true);
          setLocalEmail('');
          setLocalPassword('');
        } else {
          alert('Invalid credentials. Use: admin@portal.com / admin2024');
          setLocalEmail('');
          setLocalPassword('');
        }
        setIsLoading(false);
      }, 1000);
    }, [localEmail, localPassword]);

    return (
      <div className="space-y-8">
        <div className="relative">
          <Mail className={`absolute left-5 top-5 ${darkMode ? 'text-slate-400' : 'text-slate-600'} pointer-events-none z-10`} size={22} />
          <input
            type="email"
            placeholder="Enter your email address"
            value={localEmail}
            onChange={(e) => setLocalEmail(e.target.value)}
            className={`w-full pl-14 pr-5 py-5 text-lg rounded-2xl border ${
              darkMode 
                ? 'bg-slate-700/50 border-slate-600/50 text-white placeholder-slate-400 focus:bg-slate-700/70' 
                : 'bg-white/90 border-slate-300/70 text-slate-800 placeholder-slate-500 focus:bg-white'
            } focus:ring-2 focus:ring-purple-500 focus:border-transparent backdrop-blur-sm transition-all duration-200 hover:shadow-lg outline-none`}
            autoComplete="email"
          />
        </div>

        <div className="relative">
          <Lock className={`absolute left-5 top-5 ${darkMode ? 'text-slate-400' : 'text-slate-600'} pointer-events-none z-10`} size={22} />
          <input
            type="password"
            placeholder="Enter your password"
            value={localPassword}
            onChange={(e) => setLocalPassword(e.target.value)}
            className={`w-full pl-14 pr-5 py-5 text-lg rounded-2xl border ${
              darkMode 
                ? 'bg-slate-700/50 border-slate-600/50 text-white placeholder-slate-400 focus:bg-slate-700/70' 
                : 'bg-white/90 border-slate-300/70 text-slate-800 placeholder-slate-500 focus:bg-white'
            } focus:ring-2 focus:ring-purple-500 focus:border-transparent backdrop-blur-sm transition-all duration-200 hover:shadow-lg outline-none`}
            autoComplete="current-password"
          />
        </div>

        <button
          onClick={handleLocalLogin}
          disabled={isLoading}
          className="w-full py-5 px-8 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 hover:from-blue-700 hover:via-purple-700 hover:to-pink-700 text-white font-bold text-lg rounded-2xl shadow-2xl hover:shadow-purple-500/25 transform hover:-translate-y-1 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden"
        >
          <span className="relative flex items-center justify-center">
            {isLoading ? (
              <>
                <div className="animate-spin rounded-full h-6 w-6 border-2 border-white border-t-transparent mr-3"></div>
                Authenticating...
              </>
            ) : (
              <>
                <Shield size={22} className="mr-3" />
                Access Dashboard
              </>
            )}
          </span>
        </button>
      </div>
    );
  });

  // Enhanced Login Page with professional styling
  const LoginPage = () => (
    <div className={`min-h-screen relative overflow-hidden ${darkMode ? 'bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900' : 'bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50'}`}>
      {/* Professional background pattern */}
      <div className="absolute inset-0">
        <div className={`absolute inset-0 opacity-5 ${darkMode ? '' : ''}`} 
             style={{
               backgroundImage: `radial-gradient(circle at 25px 25px, ${darkMode ? '#64748b' : '#6366f1'} 2px, transparent 0), 
                               radial-gradient(circle at 75px 75px, ${darkMode ? '#475569' : '#8b5cf6'} 2px, transparent 0)`,
               backgroundSize: '100px 100px'
             }}>
        </div>
      </div>
      
      <div className="relative z-10 min-h-screen flex items-center justify-center p-6">
        <div className="w-full max-w-lg">
          <div className={`relative p-10 rounded-3xl shadow-2xl backdrop-blur-xl border ${
            darkMode 
              ? 'bg-slate-800/80 border-slate-700/50' 
              : 'bg-white/90 border-white/20'
          }`}>
            
            <div className="text-center mb-10">
              <div className={`w-24 h-24 mx-auto rounded-3xl ${darkMode ? 'bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500' : 'bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600'} flex items-center justify-center mb-8 shadow-2xl`}>
                <Shield className="text-white" size={48} />
              </div>
              <h1 className={`text-5xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'} mb-4`}>
                Admin Portal
              </h1>
              <p className={`${darkMode ? 'text-slate-300' : 'text-slate-600'} text-xl mb-6`}>
                Professional Management Dashboard
              </p>
            </div>

            <LoginForm />

            {/* Demo credentials */}
            <div className={`mt-10 p-6 rounded-2xl ${darkMode ? 'bg-blue-900/20 border border-blue-700/30' : 'bg-blue-50/80 border border-blue-200/30'} backdrop-blur-sm`}>
              <div className="text-center">
                <div className={`text-sm font-semibold ${darkMode ? 'text-blue-300' : 'text-blue-700'} mb-3`}>Demo Access</div>
                <div className={`text-sm ${darkMode ? 'text-slate-300' : 'text-slate-600'} space-y-1`}>
                  <div><strong>Email:</strong> admin@portal.com</div>
                  <div><strong>Password:</strong> admin2024</div>
                </div>
              </div>
            </div>
          </div>

          {/* Theme toggle */}
          <div className="absolute top-8 right-8">
            <button
              onClick={toggleTheme}
              className={`p-4 rounded-2xl backdrop-blur-md ${darkMode ? 'bg-slate-800/50 text-yellow-400' : 'bg-white/50 text-slate-700'} hover:scale-110 transition-all duration-300 shadow-xl`}
            >
              {darkMode ? <Sun size={28} /> : <Moon size={28} />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  // Enhanced Modal Component with category support
  const Modal = () => (
    showModal && (
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
        <div className={`${darkMode ? 'bg-slate-800' : 'bg-white'} rounded-3xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto`}>
          <div className={`px-8 py-6 border-b ${darkMode ? 'border-slate-700' : 'border-slate-200'} flex items-center justify-between`}>
            <h3 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
              {editingItem ? 'Edit' : 'Add'} {modalType.charAt(0).toUpperCase() + modalType.slice(1)}
            </h3>
            <button 
              onClick={closeModal} 
              className={`p-3 hover:bg-slate-100 rounded-2xl transition-colors ${darkMode ? 'hover:bg-slate-700 text-slate-400' : 'text-slate-500'}`}
            >
              <X size={24} />
            </button>
          </div>

          <div className="p-8">
            {modalType === 'product' && (
              <div className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className={`block text-sm font-semibold ${darkMode ? 'text-slate-300' : 'text-slate-700'} mb-3`}>Product Name</label>
                    <input
                      type="text"
                      value={formData.name || ''}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className={`w-full px-4 py-4 rounded-2xl border ${darkMode ? 'bg-slate-700 border-slate-600 text-white' : 'bg-slate-50 border-slate-300 text-slate-800'} focus:ring-2 focus:ring-purple-500 transition-all`}
                      placeholder="Enter product name"
                    />
                  </div>
                  <div>
                    <label className={`block text-sm font-semibold ${darkMode ? 'text-slate-300' : 'text-slate-700'} mb-3`}>Category</label>
                    <select
                      value={formData.category || ''}
                      onChange={(e) => setFormData({...formData, category: e.target.value, subcategory: ''})}
                      className={`w-full px-4 py-4 rounded-2xl border ${darkMode ? 'bg-slate-700 border-slate-600 text-white' : 'bg-slate-50 border-slate-300 text-slate-800'} focus:ring-2 focus:ring-purple-500 transition-all`}
                    >
                      <option value="">Select Category</option>
                      {Object.keys(productCategories).map(category => (
                        <option key={category} value={category}>{category}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {formData.category && (
                  <div>
                    <label className={`block text-sm font-semibold ${darkMode ? 'text-slate-300' : 'text-slate-700'} mb-3`}>Sub-Category</label>
                    <select
                      value={formData.subcategory || ''}
                      onChange={(e) => setFormData({...formData, subcategory: e.target.value})}
                      className={`w-full px-4 py-4 rounded-2xl border ${darkMode ? 'bg-slate-700 border-slate-600 text-white' : 'bg-slate-50 border-slate-300 text-slate-800'} focus:ring-2 focus:ring-purple-500 transition-all`}
                    >
                      <option value="">Select Sub-Category</option>
                      {productCategories[formData.category]?.subcategories.map(sub => (
                        <option key={sub} value={sub}>{sub}</option>
                      ))}
                    </select>
                  </div>
                )}
                
                <div>
                  <label className={`block text-sm font-semibold ${darkMode ? 'text-slate-300' : 'text-slate-700'} mb-3`}>Product Description</label>
                  <textarea
                    value={formData.description || ''}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                    className={`w-full px-4 py-4 rounded-2xl border ${darkMode ? 'bg-slate-700 border-slate-600 text-white' : 'bg-slate-50 border-slate-300 text-slate-800'} focus:ring-2 focus:ring-purple-500 transition-all`}
                    rows="4"
                    placeholder="Detailed product description..."
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className={`block text-sm font-semibold ${darkMode ? 'text-slate-300' : 'text-slate-700'} mb-3`}>Price (₹)</label>
                    <input
                      type="number"
                      value={formData.price || ''}
                      onChange={(e) => setFormData({...formData, price: parseInt(e.target.value)})}
                      className={`w-full px-4 py-4 rounded-2xl border ${darkMode ? 'bg-slate-700 border-slate-600 text-white' : 'bg-slate-50 border-slate-300 text-slate-800'} focus:ring-2 focus:ring-purple-500 transition-all`}
                      placeholder="0"
                    />
                  </div>
                  <div>
                    <label className={`block text-sm font-semibold ${darkMode ? 'text-slate-300' : 'text-slate-700'} mb-3`}>Points</label>
                    <input
                      type="number"
                      value={formData.points || ''}
                      onChange={(e) => setFormData({...formData, points: parseInt(e.target.value)})}
                      className={`w-full px-4 py-4 rounded-2xl border ${darkMode ? 'bg-slate-700 border-slate-600 text-white' : 'bg-slate-50 border-slate-300 text-slate-800'} focus:ring-2 focus:ring-purple-500 transition-all`}
                      placeholder="0"
                    />
                  </div>
                  <div>
                    <label className={`block text-sm font-semibold ${darkMode ? 'text-slate-300' : 'text-slate-700'} mb-3`}>Stock</label>
                    <input
                      type="number"
                      value={formData.stock || ''}
                      onChange={(e) => setFormData({...formData, stock: parseInt(e.target.value)})}
                      className={`w-full px-4 py-4 rounded-2xl border ${darkMode ? 'bg-slate-700 border-slate-600 text-white' : 'bg-slate-50 border-slate-300 text-slate-800'} focus:ring-2 focus:ring-purple-500 transition-all`}
                      placeholder="0"
                    />
                  </div>
                </div>
                
                <div>
                  <label className={`block text-sm font-semibold ${darkMode ? 'text-slate-300' : 'text-slate-700'} mb-3`}>Product Icon/Emoji</label>
                  <input
                    type="text"
                    value={formData.image || ''}
                    onChange={(e) => setFormData({...formData, image: e.target.value})}
                    placeholder="🌿"
                    className={`w-full px-4 py-4 rounded-2xl border ${darkMode ? 'bg-slate-700 border-slate-600 text-white' : 'bg-slate-50 border-slate-300 text-slate-800'} focus:ring-2 focus:ring-purple-500 transition-all`}
                  />
                </div>
              </div>
            )}

            {/* Customer and Banner forms */}
            {modalType === 'customer' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className={`block text-sm font-semibold ${darkMode ? 'text-slate-300' : 'text-slate-700'} mb-3`}>Full Name</label>
                  <input
                    type="text"
                    value={formData.name || ''}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className={`w-full px-4 py-4 rounded-2xl border ${darkMode ? 'bg-slate-700 border-slate-600 text-white' : 'bg-slate-50 border-slate-300 text-slate-800'} focus:ring-2 focus:ring-purple-500 transition-all`}
                    placeholder="Enter customer name"
                  />
                </div>
                <div>
                  <label className={`block text-sm font-semibold ${darkMode ? 'text-slate-300' : 'text-slate-700'} mb-3`}>Mobile Number</label>
                  <input
                    type="tel"
                    value={formData.mobile || ''}
                    onChange={(e) => setFormData({...formData, mobile: e.target.value})}
                    className={`w-full px-4 py-4 rounded-2xl border ${darkMode ? 'bg-slate-700 border-slate-600 text-white' : 'bg-slate-50 border-slate-300 text-slate-800'} focus:ring-2 focus:ring-purple-500 transition-all`}
                    placeholder="+91 XXXXX XXXXX"
                  />
                </div>
                <div>
                  <label className={`block text-sm font-semibold ${darkMode ? 'text-slate-300' : 'text-slate-700'} mb-3`}>Email Address</label>
                  <input
                    type="email"
                    value={formData.email || ''}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className={`w-full px-4 py-4 rounded-2xl border ${darkMode ? 'bg-slate-700 border-slate-600 text-white' : 'bg-slate-50 border-slate-300 text-slate-800'} focus:ring-2 focus:ring-purple-500 transition-all`}
                    placeholder="customer@example.com"
                  />
                </div>
                <div>
                  <label className={`block text-sm font-semibold ${darkMode ? 'text-slate-300' : 'text-slate-700'} mb-3`}>Preferred Platform</label>
                  <select
                    value={formData.purchasedFrom || ''}
                    onChange={(e) => setFormData({...formData, purchasedFrom: e.target.value})}
                    className={`w-full px-4 py-4 rounded-2xl border ${darkMode ? 'bg-slate-700 border-slate-600 text-white' : 'bg-slate-50 border-slate-300 text-slate-800'} focus:ring-2 focus:ring-purple-500 transition-all`}
                  >
                    <option value="">Select Platform</option>
                    <option value="Website">Website</option>
                    <option value="Mobile App">Mobile App</option>
                    <option value="Social Media">Social Media</option>
                    <option value="Referral">Referral</option>
                  </select>
                </div>
                <div>
                  <label className={`block text-sm font-semibold ${darkMode ? 'text-slate-300' : 'text-slate-700'} mb-3`}>Preferred Category</label>
                  <select
                    value={formData.preferredCategory || ''}
                    onChange={(e) => setFormData({...formData, preferredCategory: e.target.value})}
                    className={`w-full px-4 py-4 rounded-2xl border ${darkMode ? 'bg-slate-700 border-slate-600 text-white' : 'bg-slate-50 border-slate-300 text-slate-800'} focus:ring-2 focus:ring-purple-500 transition-all`}
                  >
                    <option value="">Select Preferred Category</option>
                    {Object.keys(productCategories).map(category => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={`block text-sm font-semibold ${darkMode ? 'text-slate-300' : 'text-slate-700'} mb-3`}>Customer Status</label>
                  <select
                    value={formData.status || 'Active'}
                    onChange={(e) => setFormData({...formData, status: e.target.value})}
                    className={`w-full px-4 py-4 rounded-2xl border ${darkMode ? 'bg-slate-700 border-slate-600 text-white' : 'bg-slate-50 border-slate-300 text-slate-800'} focus:ring-2 focus:ring-purple-500 transition-all`}
                  >
                    <option value="Active">Active</option>
                    <option value="Premium">Premium</option>
                    <option value="VIP">VIP</option>
                    <option value="Inactive">Inactive</option>
                  </select>
                </div>
              </div>
            )}

            {modalType === 'banner' && (
              <div className="space-y-6">
                <div>
                  <label className={`block text-sm font-semibold ${darkMode ? 'text-slate-300' : 'text-slate-700'} mb-3`}>Banner Title</label>
                  <input
                    type="text"
                    value={formData.title || ''}
                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                    className={`w-full px-4 py-4 rounded-2xl border ${darkMode ? 'bg-slate-700 border-slate-600 text-white' : 'bg-slate-50 border-slate-300 text-slate-800'} focus:ring-2 focus:ring-purple-500 transition-all`}
                    placeholder="Enter banner title"
                  />
                </div>
                
                <div>
                  <label className={`block text-sm font-semibold ${darkMode ? 'text-slate-300' : 'text-slate-700'} mb-3`}>Banner Description</label>
                  <textarea
                    value={formData.text || ''}
                    onChange={(e) => setFormData({...formData, text: e.target.value})}
                    className={`w-full px-4 py-4 rounded-2xl border ${darkMode ? 'bg-slate-700 border-slate-600 text-white' : 'bg-slate-50 border-slate-300 text-slate-800'} focus:ring-2 focus:ring-purple-500 transition-all`}
                    rows="3"
                    placeholder="Banner description text..."
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className={`block text-sm font-semibold ${darkMode ? 'text-slate-300' : 'text-slate-700'} mb-3`}>Link URL</label>
                    <input
                      type="url"
                      value={formData.link || ''}
                      onChange={(e) => setFormData({...formData, link: e.target.value})}
                      className={`w-full px-4 py-4 rounded-2xl border ${darkMode ? 'bg-slate-700 border-slate-600 text-white' : 'bg-slate-50 border-slate-300 text-slate-800'} focus:ring-2 focus:ring-purple-500 transition-all`}
                      placeholder="https://example.com"
                    />
                  </div>
                  <div>
                    <label className={`block text-sm font-semibold ${darkMode ? 'text-slate-300' : 'text-slate-700'} mb-3`}>Banner Icon/Emoji</label>
                    <input
                      type="text"
                      value={formData.image || ''}
                      onChange={(e) => setFormData({...formData, image: e.target.value})}
                      placeholder="🌿"
                      className={`w-full px-4 py-4 rounded-2xl border ${darkMode ? 'bg-slate-700 border-slate-600 text-white' : 'bg-slate-50 border-slate-300 text-slate-800'} focus:ring-2 focus:ring-purple-500 transition-all`}
                    />
                  </div>
                </div>

                <div className={`flex items-center justify-between p-6 rounded-2xl ${darkMode ? 'bg-slate-700/50' : 'bg-slate-100/50'}`}>
                  <div>
                    <label className={`text-sm font-semibold ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>Active Status</label>
                    <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'} mt-1`}>Toggle banner visibility</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setFormData({...formData, active: !formData.active})}
                    className={`w-16 h-8 rounded-full transition-colors duration-300 ${formData.active ? 'bg-gradient-to-r from-green-400 to-green-600' : 'bg-slate-300'} relative shadow-lg`}
                  >
                    <div className={`w-7 h-7 bg-white rounded-full absolute top-0.5 transition-transform duration-300 shadow-lg ${formData.active ? 'translate-x-8' : 'translate-x-0.5'}`}>
                      <div className="flex items-center justify-center h-full">
                        {formData.active ? <CheckCircle size={12} className="text-green-600" /> : <X size={12} className="text-slate-400" />}
                      </div>
                    </div>
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className={`px-8 py-6 border-t ${darkMode ? 'border-slate-700' : 'border-slate-200'} flex justify-end space-x-4`}>
            <button
              onClick={closeModal}
              className={`px-8 py-4 rounded-2xl border ${darkMode ? 'border-slate-600 text-slate-300 hover:bg-slate-700' : 'border-slate-300 text-slate-700 hover:bg-slate-50'} transition-all font-medium`}
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-2xl flex items-center space-x-3 transition-all font-medium shadow-xl hover:shadow-2xl transform hover:-translate-y-1"
            >
              <Save size={20} />
              <span>{editingItem ? 'Update' : 'Create'}</span>
            </button>
          </div>
        </div>
      </div>
    )
  );

  // Enhanced Sidebar
  const Sidebar = () => (
    <div className={`${sidebarOpen ? 'w-80' : 'w-20'} transition-all duration-500 ${darkMode ? 'bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900' : 'bg-gradient-to-b from-white via-slate-50 to-white'} border-r ${darkMode ? 'border-slate-700/50' : 'border-slate-200/50'} h-screen fixed left-0 top-0 z-40 shadow-2xl`}>
      <div className={`${sidebarOpen ? 'p-6' : 'p-0'} transition-all duration-200`}>
        <div className={`flex items-center ${sidebarOpen ? 'justify-between' : 'justify-center'}`}>
          <div className={`${sidebarOpen ? 'block' : 'hidden'} transition-all duration-200`}>
            <h1 className={`text-2xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent`}>
              Management Portal
            </h1>
            <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'} mt-1`}>Professional Dashboard</p>
          </div>
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)} 
            className={`p-3 rounded-2xl hover:bg-slate-500/10 ${darkMode ? 'text-white' : 'text-slate-600'} transition-all duration-200 ${sidebarOpen ? '' : 'mx-auto'}`}
          >
            <Menu size={24} />
          </button>
        </div>
      </div>
      
      <nav className={`mt-6 ${sidebarOpen ? 'px-4' : 'px-0'}`}>
        {[
          { id: 'analytics', icon: BarChart3, label: 'Analytics Dashboard', color: 'from-blue-500 to-cyan-500' },
          { id: 'customers', icon: Users, label: 'Customer Management', color: 'from-green-500 to-emerald-500' },
          { id: 'products', icon: Package, label: 'Product Catalog', color: 'from-purple-500 to-violet-500' },
          { id: 'banners', icon: ImageIcon, label: 'Banner Management', color: 'from-pink-500 to-rose-500' }
        ].map((item, index) => {
          const IconComponent = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center ${sidebarOpen ? 'px-6' : 'px-0 justify-center'} py-4 text-left rounded-2xl mb-3 transition-all duration-200 group ${
                activeTab === item.id 
                  ? `bg-gradient-to-r ${item.color} text-white shadow-xl` 
                  : `${darkMode ? 'text-slate-300 hover:text-white hover:bg-slate-700/50' : 'text-slate-600 hover:text-slate-800 hover:bg-slate-100/50'}`
              }`}
            >
              <IconComponent size={24} className={`${sidebarOpen ? 'mr-4' : 'mr-0'} flex-shrink-0`} />
              <div className={`${sidebarOpen ? 'block' : 'hidden'} transition-all duration-200`}>
                <span className="font-semibold">{item.label}</span>
              </div>
            </button>
          );
        })}
      </nav>

      {/* User section */}
      <div className={`absolute bottom-6 ${sidebarOpen ? 'left-4 right-4' : 'left-2 right-2'} p-4 rounded-2xl ${darkMode ? 'bg-slate-800/50' : 'bg-slate-100/50'}`}>
        <div className={`${sidebarOpen ? 'block' : 'hidden'} transition-all duration-200`}>
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center flex-shrink-0">
              <User className="text-white" size={24} />
            </div>
            <div className="min-w-0">
              <div className={`font-semibold ${darkMode ? 'text-white' : 'text-slate-800'} truncate`}>Administrator</div>
              <div className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'} truncate`}>System Manager</div>
            </div>
          </div>
        </div>
        <button
          onClick={() => setIsLoggedIn(false)}
          className={`w-full flex items-center ${sidebarOpen ? 'justify-center' : 'justify-center'} px-4 py-3 rounded-xl text-red-500 hover:bg-red-50 ${darkMode ? 'hover:bg-red-900/20' : ''} transition-all font-medium`}
        >
          <ArrowLeft size={20} className={`${sidebarOpen ? 'mr-2' : 'mr-0'} flex-shrink-0`} />
          <span className={`${sidebarOpen ? 'block' : 'hidden'} transition-all duration-200`}>Logout</span>
        </button>
      </div>
    </div>
  );

  // Enhanced Header
  const Header = () => (
    <div className={`${sidebarOpen ? 'ml-80' : 'ml-20'} transition-all duration-500 ${darkMode ? 'bg-gradient-to-r from-slate-800 via-slate-900 to-slate-800' : 'bg-gradient-to-r from-white via-slate-50 to-white'} border-b ${darkMode ? 'border-slate-700/50' : 'border-slate-200/50'} px-8 py-6 flex justify-between items-center shadow-xl`}>
      <div>
        <h2 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'} mb-2`}>
          {activeTab === 'analytics' && 'Analytics Dashboard'}
          {activeTab === 'customers' && 'Customer Management'}
          {activeTab === 'products' && 'Product Catalog'}
          {activeTab === 'banners' && 'Banner Management'}
        </h2>
        <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
          {new Date().toLocaleDateString('en-US', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}
        </p>
      </div>
      <div className="flex items-center space-x-6">
        <div className={`px-4 py-2 rounded-xl ${darkMode ? 'bg-slate-700/50 text-slate-300' : 'bg-slate-100/50 text-slate-600'} border ${darkMode ? 'border-slate-600/50' : 'border-slate-200/50'}`}>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm font-medium">System Online</span>
          </div>
        </div>
        <button
          onClick={toggleTheme}
          className={`p-3 rounded-2xl hover:bg-slate-500/10 ${darkMode ? 'text-yellow-400' : 'text-slate-600'} transition-all duration-300`}
        >
          {darkMode ? <Sun size={24} /> : <Moon size={24} />}
        </button>
      </div>
    </div>
  );

  // Enhanced Analytics Dashboard
  const AnalyticsTab = () => (
    <div className="space-y-8">
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          {
            title: 'Total Revenue',
            value: `₹${(analyticsData.totalRevenue / 100000).toFixed(1)}L`,
            change: '+23.5%',
            icon: DollarSign,
            color: 'from-green-500 to-emerald-500'
          },
          {
            title: 'Total Orders',
            value: analyticsData.totalOrders,
            change: '+18.2%',
            icon: ShoppingCart,
            color: 'from-blue-500 to-cyan-500'
          },
          {
            title: 'Active Customers',
            value: analyticsData.activeUsers,
            change: '+12.8%',
            icon: Users,
            color: 'from-purple-500 to-violet-500'
          },
          {
            title: 'Reward Points',
            value: `${(analyticsData.totalPoints / 1000).toFixed(1)}K`,
            change: '+15.3%',
            icon: Award,
            color: 'from-pink-500 to-rose-500'
          }
        ].map((metric, index) => (
          <div
            key={index}
            className={`p-8 rounded-3xl ${darkMode ? 'bg-slate-800/50' : 'bg-white/50'} backdrop-blur-sm border ${darkMode ? 'border-slate-700/50' : 'border-slate-200/50'} shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1`}
          >
            <div className="flex items-center justify-between mb-6">
              <div className={`p-4 rounded-2xl bg-gradient-to-br ${metric.color} shadow-lg`}>
                <metric.icon className="text-white" size={28} />
              </div>
              <div className="flex items-center text-green-500 font-bold">
                <TrendingUp size={16} />
                <span className="ml-1 text-sm">{metric.change}</span>
              </div>
            </div>
            <div>
              <p className={`text-sm font-medium ${darkMode ? 'text-slate-400' : 'text-slate-600'} mb-2`}>{metric.title}</p>
              <p className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                {metric.value}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Category Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className={`p-8 rounded-3xl ${darkMode ? 'bg-slate-800/50' : 'bg-white/50'} backdrop-blur-sm border ${darkMode ? 'border-slate-700/50' : 'border-slate-200/50'} shadow-xl`}>
          <div className="flex items-center justify-between mb-8">
            <h3 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>Top Categories</h3>
            <Target className={`${darkMode ? 'text-blue-400' : 'text-blue-600'}`} size={24} />
          </div>
          
          <div className="space-y-6">
            {analyticsData.topCategories.map((category, index) => (
              <div key={index} className="group">
                <div className="flex items-center justify-between mb-3">
                  <span className={`font-semibold ${darkMode ? 'text-slate-200' : 'text-slate-700'}`}>
                    {category.name}
                  </span>
                  <div className="text-right">
                    <div className={`font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>{category.orders}</div>
                    <div className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>{category.percentage}%</div>
                  </div>
                </div>
                <div className={`w-full bg-slate-200 ${darkMode ? 'bg-slate-700' : ''} rounded-full h-3 overflow-hidden`}>
                  <div 
                    className={`h-3 bg-gradient-to-r ${category.color} rounded-full transition-all duration-1000 ease-out`}
                    style={{ width: `${category.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={`p-8 rounded-3xl ${darkMode ? 'bg-slate-800/50' : 'bg-white/50'} backdrop-blur-sm border ${darkMode ? 'border-slate-700/50' : 'border-slate-200/50'} shadow-xl`}>
          <div className="flex items-center justify-between mb-8">
            <h3 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>Monthly Growth</h3>
            <Activity className={`${darkMode ? 'text-green-400' : 'text-green-600'}`} size={24} />
          </div>
          
          <div className="grid grid-cols-6 gap-4 items-end h-48">
            {analyticsData.monthlyGrowth.map((month, index) => (
              <div key={index} className="text-center">
                <div className={`relative bg-gradient-to-t from-slate-200 to-slate-100 ${darkMode ? 'from-slate-700 to-slate-600' : ''} rounded-lg overflow-hidden mb-2`} style={{ height: '120px' }}>
                  <div 
                    className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-blue-500 to-purple-500 rounded-b-lg transition-all duration-1000 ease-out"
                    style={{ height: `${(month.orders / 72) * 100}%` }}
                  />
                </div>
                <div className={`text-xs font-bold ${darkMode ? 'text-white' : 'text-slate-800'} mb-1`}>{month.month}</div>
                <div className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>{month.orders}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  // Enhanced Products Tab
  const ProductsTab = () => {
    const filteredProducts = applyFilters(products, 'product');

    return (
      <div className="space-y-8">
        {/* Header Actions */}
        <div className="space-y-6">
          <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between">
            <div className="flex-1">
              <h3 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'} mb-2`}>Product Management</h3>
              <p className={`${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Manage your product catalog and inventory</p>
            </div>
            <button 
              onClick={() => openModal('product')}
              className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 hover:from-blue-700 hover:via-purple-700 hover:to-pink-700 text-white px-8 py-4 rounded-2xl flex items-center space-x-3 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1 font-medium"
            >
              <Plus size={20} />
              <span>Add Product</span>
            </button>
          </div>

          {/* Filter Controls */}
          <div className={`p-6 rounded-2xl ${darkMode ? 'bg-slate-800/50' : 'bg-white/50'} backdrop-blur-sm border ${darkMode ? 'border-slate-700/50' : 'border-slate-200/50'} shadow-lg`}>
            <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center">
              <div className="flex items-center space-x-2">
                <Filter className={`${darkMode ? 'text-slate-400' : 'text-slate-600'}`} size={20} />
                <span className={`font-semibold ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>Filter & Sort</span>
              </div>
              
              <div className="flex flex-wrap gap-4 items-center flex-1">
                <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                  <select
                    value={filters.productCategory}
                    onChange={(e) => setFilters({...filters, productCategory: e.target.value})}
                    className={`px-4 py-3 rounded-xl border ${darkMode ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-slate-300 text-slate-800'} focus:ring-2 focus:ring-purple-500 transition-all min-w-[180px]`}
                  >
                    <option value="">All Categories</option>
                    {Object.keys(productCategories).map(category => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>

                  <select
                    value={filters.sortBy}
                    onChange={(e) => setFilters({...filters, sortBy: e.target.value})}
                    className={`px-4 py-3 rounded-xl border ${darkMode ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-slate-300 text-slate-800'} focus:ring-2 focus:ring-purple-500 transition-all min-w-[160px]`}
                  >
                    <option value="name">Sort by Name</option>
                    <option value="price">Sort by Price</option>
                    <option value="rating">Sort by Rating</option>
                    <option value="sales">Sort by Sales</option>
                    <option value="stock">Sort by Stock</option>
                  </select>

                  <select
                    value={filters.sortOrder}
                    onChange={(e) => setFilters({...filters, sortOrder: e.target.value})}
                    className={`px-4 py-3 rounded-xl border ${darkMode ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-slate-300 text-slate-800'} focus:ring-2 focus:ring-purple-500 transition-all min-w-[140px]`}
                  >
                    <option value="asc">Ascending</option>
                    <option value="desc">Descending</option>
                  </select>
                </div>

                <div className="flex items-center gap-4 ml-auto">
                  <button
                    onClick={clearFilters}
                    className={`px-6 py-3 rounded-xl border ${darkMode ? 'border-slate-600 text-slate-300 hover:bg-slate-700' : 'border-slate-300 text-slate-700 hover:bg-slate-50'} transition-all font-medium`}
                  >
                    Clear Filters
                  </button>
                  
                  <div className={`text-sm font-medium ${darkMode ? 'text-slate-400' : 'text-slate-600'} px-4 py-2 rounded-xl ${darkMode ? 'bg-slate-700/50' : 'bg-slate-100/50'}`}>
                    {filteredProducts.length} of {products.length} products
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Category Overview */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 mb-8">
          {Object.entries(productCategories).map(([category, config]) => {
            const categoryProducts = products.filter(p => p.category === category);
            const IconComponent = config.icon;
            return (
              <div key={category} className={`p-4 rounded-2xl ${darkMode ? 'bg-slate-800/50' : 'bg-white/50'} backdrop-blur-sm border ${darkMode ? 'border-slate-700/50' : 'border-slate-200/50'} text-center hover:shadow-lg transition-all duration-300`}>
                <div className={`w-12 h-12 mx-auto mb-3 rounded-xl bg-gradient-to-br ${config.color} flex items-center justify-center shadow-lg`}>
                  <IconComponent className="text-white" size={20} />
                </div>
                <h4 className={`font-semibold text-sm ${darkMode ? 'text-white' : 'text-slate-800'} mb-1`}>{category}</h4>
                <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>{categoryProducts.length} products</p>
              </div>
            );
          })}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map(product => {
            const categoryConfig = productCategories[product.category];
            const IconComponent = categoryConfig?.icon || Package;
            
            return (
              <div key={product.id} className={`group relative overflow-hidden rounded-3xl ${darkMode ? 'bg-slate-800/50' : 'bg-white/50'} backdrop-blur-sm border ${darkMode ? 'border-slate-700/50' : 'border-slate-200/50'} shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2`}>
                {/* Product Image */}
                <div className={`relative h-48 bg-gradient-to-br ${categoryConfig?.color || 'from-slate-400 to-slate-600'} flex items-center justify-center overflow-hidden`}>
                  <div className="text-6xl transform group-hover:scale-125 transition-transform duration-500">
                    {product.image || '📦'}
                  </div>
                  <div className="absolute top-4 right-4">
                    <div className={`px-3 py-1 rounded-xl text-xs font-bold ${product.stock < 30 ? 'bg-red-500' : product.stock < 50 ? 'bg-yellow-500' : 'bg-green-500'} text-white shadow-lg`}>
                      {product.stock} left
                    </div>
                  </div>
                  <div className="absolute top-4 left-4">
                    <div className="flex items-center space-x-1 px-3 py-1 rounded-xl bg-white/90 dark:bg-slate-800/90 shadow-lg">
                      <Star className="text-yellow-500" size={12} />
                      <span className={`text-xs font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>{product.rating}</span>
                    </div>
                  </div>
                  <div className="absolute bottom-4 left-4">
                    <div className={`w-8 h-8 rounded-xl bg-gradient-to-br ${categoryConfig?.color || 'from-slate-400 to-slate-600'} flex items-center justify-center shadow-lg`}>
                      <IconComponent className="text-white" size={16} />
                    </div>
                  </div>
                </div>
                
                {/* Product Info */}
                <div className="p-6">
                  <div className="mb-4">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-slate-800'} group-hover:text-purple-600 transition-colors line-clamp-2`}>
                        {product.name}
                      </h3>
                    </div>
                    <div className="flex items-center space-x-2 mb-3">
                      <span className={`px-2 py-1 rounded-lg text-xs font-medium ${darkMode ? 'bg-slate-700 text-slate-300' : 'bg-slate-100 text-slate-600'}`}>
                        {product.category}
                      </span>
                      {product.subcategory && (
                        <span className={`px-2 py-1 rounded-lg text-xs ${darkMode ? 'bg-slate-600 text-slate-300' : 'bg-slate-200 text-slate-600'}`}>
                          {product.subcategory}
                        </span>
                      )}
                    </div>
                    <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'} line-clamp-2`}>
                      {product.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                        ₹{product.price?.toLocaleString()}
                      </div>
                      <div className="flex items-center space-x-4 text-sm">
                        <div className={`flex items-center ${darkMode ? 'text-blue-400' : 'text-blue-600'}`}>
                          <Award size={12} className="mr-1" />
                          {product.points} pts
                        </div>
                        <div className={`flex items-center ${darkMode ? 'text-green-400' : 'text-green-600'}`}>
                          <TrendingUp size={12} className="mr-1" />
                          {product.sales} sold
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex space-x-2">
                    <button 
                      onClick={() => openModal('product', product)}
                      className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-xl flex items-center justify-center space-x-2 transition-all duration-300 shadow-lg hover:shadow-xl font-medium text-sm"
                    >
                      <Edit size={14} />
                      <span>Edit</span>
                    </button>
                    <button 
                      onClick={() => handleDelete('product', product.id)}
                      className="flex-1 bg-red-600 hover:bg-red-700 text-white py-3 px-4 rounded-xl flex items-center justify-center space-x-2 transition-all duration-300 shadow-lg hover:shadow-xl font-medium text-sm"
                    >
                      <Trash2 size={14} />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  // Enhanced Customers Tab
  const CustomersTab = () => {
    const filteredCustomers = applyFilters(customers, 'customer');

    return (
      <div className="space-y-8">
        {/* Header Actions */}
        <div className="space-y-6">
          <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between">
            <div className="flex-1">
              <h3 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'} mb-2`}>Customer Management</h3>
              <p className={`${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Manage customer information and relationships</p>
            </div>
            <button 
              onClick={() => openModal('customer')}
              className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 hover:from-blue-700 hover:via-purple-700 hover:to-pink-700 text-white px-8 py-4 rounded-2xl flex items-center space-x-3 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1 font-medium"
            >
              <Plus size={20} />
              <span>Add Customer</span>
            </button>
          </div>

          {/* Filter Controls */}
          <div className={`p-6 rounded-2xl ${darkMode ? 'bg-slate-800/50' : 'bg-white/50'} backdrop-blur-sm border ${darkMode ? 'border-slate-700/50' : 'border-slate-200/50'} shadow-lg`}>
            <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center">
              <div className="flex items-center space-x-2">
                <Filter className={`${darkMode ? 'text-slate-400' : 'text-slate-600'}`} size={20} />
                <span className={`font-semibold ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>Filter & Sort</span>
              </div>
              
              <div className="flex flex-wrap gap-4 items-center flex-1">
                <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                  <select
                    value={filters.customerStatus}
                    onChange={(e) => setFilters({...filters, customerStatus: e.target.value})}
                    className={`px-4 py-3 rounded-xl border ${darkMode ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-slate-300 text-slate-800'} focus:ring-2 focus:ring-purple-500 transition-all min-w-[160px]`}
                  >
                    <option value="">All Status</option>
                    <option value="Active">Active</option>
                    <option value="Premium">Premium</option>
                    <option value="VIP">VIP</option>
                    <option value="Inactive">Inactive</option>
                  </select>

                  <select
                    value={filters.sortBy}
                    onChange={(e) => setFilters({...filters, sortBy: e.target.value})}
                    className={`px-4 py-3 rounded-xl border ${darkMode ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-slate-300 text-slate-800'} focus:ring-2 focus:ring-purple-500 transition-all min-w-[180px]`}
                  >
                    <option value="name">Sort by Name</option>
                    <option value="orders">Sort by Orders</option>
                    <option value="totalSpent">Sort by Total Spent</option>
                    <option value="joinDate">Sort by Join Date</option>
                    <option value="lastOrder">Sort by Last Order</option>
                  </select>

                  <select
                    value={filters.sortOrder}
                    onChange={(e) => setFilters({...filters, sortOrder: e.target.value})}
                    className={`px-4 py-3 rounded-xl border ${darkMode ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-slate-300 text-slate-800'} focus:ring-2 focus:ring-purple-500 transition-all min-w-[140px]`}
                  >
                    <option value="asc">Ascending</option>
                    <option value="desc">Descending</option>
                  </select>
                </div>

                <div className="flex items-center gap-4 ml-auto">
                  <button
                    onClick={clearFilters}
                    className={`px-6 py-3 rounded-xl border ${darkMode ? 'border-slate-600 text-slate-300 hover:bg-slate-700' : 'border-slate-300 text-slate-700 hover:bg-slate-50'} transition-all font-medium`}
                  >
                    Clear Filters
                  </button>
                  
                  <div className={`text-sm font-medium ${darkMode ? 'text-slate-400' : 'text-slate-600'} px-4 py-2 rounded-xl ${darkMode ? 'bg-slate-700/50' : 'bg-slate-100/50'}`}>
                    {filteredCustomers.length} of {customers.length} customers
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Customer Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { label: 'Total Customers', value: customers.length, icon: Users, color: 'from-blue-500 to-cyan-500' },
            { label: 'Active Customers', value: customers.filter(c => c.status === 'Active').length, icon: CheckCircle, color: 'from-green-500 to-emerald-500' },
            { label: 'Premium Members', value: customers.filter(c => c.status === 'Premium').length, icon: Star, color: 'from-yellow-500 to-orange-500' },
            { label: 'VIP Members', value: customers.filter(c => c.status === 'VIP').length, icon: Crown, color: 'from-purple-500 to-pink-500' }
          ].map((stat, index) => (
            <div key={index} className={`p-6 rounded-2xl ${darkMode ? 'bg-slate-800/50' : 'bg-white/50'} backdrop-blur-sm border ${darkMode ? 'border-slate-700/50' : 'border-slate-200/50'} shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className={`text-sm font-medium ${darkMode ? 'text-slate-400' : 'text-slate-600'} mb-1`}>{stat.label}</p>
                  <p className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>{stat.value}</p>
                </div>
                <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.color} shadow-lg`}>
                  <stat.icon className="text-white" size={20} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Customer Table */}
        <div className={`rounded-3xl shadow-2xl border ${darkMode ? 'border-slate-700/50 bg-slate-800/30' : 'border-slate-200/50 bg-white/30'} backdrop-blur-xl overflow-hidden`}>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className={`${darkMode ? 'bg-slate-700/50' : 'bg-slate-50/50'}`}>
                <tr>
                  <th className={`px-6 py-4 text-left text-sm font-bold ${darkMode ? 'text-slate-200' : 'text-slate-700'} uppercase tracking-wider`}>Customer</th>
                  <th className={`px-6 py-4 text-left text-sm font-bold ${darkMode ? 'text-slate-200' : 'text-slate-700'} uppercase tracking-wider`}>Contact</th>
                  <th className={`px-6 py-4 text-left text-sm font-bold ${darkMode ? 'text-slate-200' : 'text-slate-700'} uppercase tracking-wider`}>Activity</th>
                  <th className={`px-6 py-4 text-left text-sm font-bold ${darkMode ? 'text-slate-200' : 'text-slate-700'} uppercase tracking-wider`}>Preference</th>
                  <th className={`px-6 py-4 text-left text-sm font-bold ${darkMode ? 'text-slate-200' : 'text-slate-700'} uppercase tracking-wider`}>Status</th>
                  <th className={`px-6 py-4 text-left text-sm font-bold ${darkMode ? 'text-slate-200' : 'text-slate-700'} uppercase tracking-wider`}>Actions</th>
                </tr>
              </thead>
              <tbody className={`${darkMode ? 'bg-slate-800/20' : 'bg-white/20'} divide-y ${darkMode ? 'divide-slate-700/50' : 'divide-slate-200/50'}`}>
                {filteredCustomers.map(customer => (
                  <tr key={customer.id} className={`hover:${darkMode ? 'bg-slate-700/30' : 'bg-slate-50/30'} transition-all duration-300 group`}>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-4">
                        <div className="relative">
                          <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 flex items-center justify-center text-white font-bold shadow-lg">
                            {customer.name.charAt(0)}
                          </div>
                          {customer.status === 'VIP' && (
                            <Crown className="absolute -top-1 -right-1 text-yellow-500" size={14} />
                          )}
                        </div>
                        <div>
                          <div className={`font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>{customer.name}</div>
                          <div className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                            Since {new Date(customer.joinDate).getFullYear()}
                          </div>
                        </div>
                      </div>
                    </td>
                    
                    <td className={`px-6 py-4 ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                      <div className="space-y-1">
                        <div className="text-sm">{customer.mobile}</div>
                        <div className="text-sm">{customer.email}</div>
                      </div>
                    </td>
                    
                    <td className="px-6 py-4">
                      <div className="space-y-1">
                        <div className={`font-semibold ${darkMode ? 'text-white' : 'text-slate-800'}`}>{customer.orders} orders</div>
                        <div className={`text-sm ${darkMode ? 'text-green-400' : 'text-green-600'}`}>₹{customer.totalSpent?.toLocaleString()}</div>
                        <div className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>via {customer.purchasedFrom}</div>
                      </div>
                    </td>
                    
                    <td className="px-6 py-4">
                      {customer.preferredCategory && (
                        <div className={`px-3 py-1 rounded-xl text-sm font-medium ${darkMode ? 'bg-slate-700 text-slate-300' : 'bg-slate-100 text-slate-600'}`}>
                          {customer.preferredCategory}
                        </div>
                      )}
                    </td>
                    
                    <td className="px-6 py-4">
                      <span className={`inline-flex px-3 py-1 text-sm font-bold rounded-xl ${
                        customer.status === 'VIP' ? 'bg-gradient-to-r from-purple-400 to-purple-600 text-white' :
                        customer.status === 'Premium' ? 'bg-gradient-to-r from-yellow-400 to-yellow-600 text-white' :
                        customer.status === 'Active' ? 'bg-gradient-to-r from-green-400 to-green-600 text-white' :
                        'bg-gradient-to-r from-slate-400 to-slate-600 text-white'
                      }`}>
                        {customer.status}
                      </span>
                    </td>
                    
                    <td className="px-6 py-4">
                      <div className="flex space-x-2">
                        <button 
                          onClick={() => openModal('customer', customer)}
                          className="p-2 text-blue-600 hover:text-blue-800 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-xl transition-all duration-300"
                        >
                          <Edit size={16} />
                        </button>
                        <button 
                          onClick={() => handleDelete('customer', customer.id)}
                          className="p-2 text-red-600 hover:text-red-800 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-all duration-300"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };

  // Enhanced Banners Tab
  const BannersTab = () => {
    const filteredBanners = applyFilters(banners, 'banner');

    return (
      <div className="space-y-8">
        <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between">
          <div className="flex-1">
            <h3 className={`text-3xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'} mb-2`}>Banner Management</h3>
            <p className={`${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Create and manage promotional content for your platform</p>
          </div>
          <button 
            onClick={() => openModal('banner')}
            className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 hover:from-blue-700 hover:via-purple-700 hover:to-pink-700 text-white px-8 py-4 rounded-2xl flex items-center space-x-3 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1 font-medium"
          >
            <Plus size={20} />
            <span>Create Banner</span>
          </button>
        </div>

        {/* Filter Controls */}
        <div className="space-y-6">
          <div className={`p-6 rounded-2xl ${darkMode ? 'bg-slate-800/50' : 'bg-white/50'} backdrop-blur-sm border ${darkMode ? 'border-slate-700/50' : 'border-slate-200/50'} shadow-lg`}>
            <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center">
              <div className="flex items-center space-x-2">
                <Filter className={`${darkMode ? 'text-slate-400' : 'text-slate-600'}`} size={20} />
                <span className={`font-semibold ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>Filter & Sort</span>
              </div>
              
              <div className="flex flex-wrap gap-4 items-center flex-1">
                <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                  <select
                    value={filters.bannerStatus}
                    onChange={(e) => setFilters({...filters, bannerStatus: e.target.value})}
                    className={`px-4 py-3 rounded-xl border ${darkMode ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-slate-300 text-slate-800'} focus:ring-2 focus:ring-purple-500 transition-all min-w-[160px]`}
                  >
                    <option value="">All Status</option>
                    <option value="active">Active Only</option>
                    <option value="inactive">Inactive Only</option>
                  </select>

                  <select
                    value={filters.sortBy}
                    onChange={(e) => setFilters({...filters, sortBy: e.target.value})}
                    className={`px-4 py-3 rounded-xl border ${darkMode ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-slate-300 text-slate-800'} focus:ring-2 focus:ring-purple-500 transition-all min-w-[180px]`}
                  >
                    <option value="title">Sort by Title</option>
                    <option value="clicks">Sort by Clicks</option>
                    <option value="impressions">Sort by Impressions</option>
                    <option value="priority">Sort by Priority</option>
                  </select>

                  <select
                    value={filters.sortOrder}
                    onChange={(e) => setFilters({...filters, sortOrder: e.target.value})}
                    className={`px-4 py-3 rounded-xl border ${darkMode ? 'bg-slate-700 border-slate-600 text-white' : 'bg-white border-slate-300 text-slate-800'} focus:ring-2 focus:ring-purple-500 transition-all min-w-[140px]`}
                  >
                    <option value="asc">Ascending</option>
                    <option value="desc">Descending</option>
                  </select>
                </div>

                <div className="flex items-center gap-4 ml-auto">
                  <button
                    onClick={clearFilters}
                    className={`px-6 py-3 rounded-xl border ${darkMode ? 'border-slate-600 text-slate-300 hover:bg-slate-700' : 'border-slate-300 text-slate-700 hover:bg-slate-50'} transition-all font-medium`}
                  >
                    Clear Filters
                  </button>
                  
                  <div className={`text-sm font-medium ${darkMode ? 'text-slate-400' : 'text-slate-600'} px-4 py-2 rounded-xl ${darkMode ? 'bg-slate-700/50' : 'bg-slate-100/50'}`}>
                    {filteredBanners.length} of {banners.length} banners
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

      {/* Banner Performance Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Total Banners', value: banners.length, icon: ImageIcon, color: 'from-blue-500 to-cyan-500' },
          { label: 'Active Banners', value: banners.filter(b => b.active).length, icon: CheckCircle, color: 'from-green-500 to-emerald-500' },
          { label: 'Total Clicks', value: banners.reduce((sum, b) => sum + b.clicks, 0), icon: Eye, color: 'from-purple-500 to-violet-500' },
          { label: 'Avg CTR', value: `${((banners.reduce((sum, b) => sum + b.clicks, 0) / banners.reduce((sum, b) => sum + b.impressions, 0)) * 100 || 0).toFixed(1)}%`, icon: Target, color: 'from-pink-500 to-rose-500' }
        ].map((stat, index) => (
          <div key={index} className={`p-6 rounded-2xl ${darkMode ? 'bg-slate-800/50' : 'bg-white/50'} backdrop-blur-sm border ${darkMode ? 'border-slate-700/50' : 'border-slate-200/50'} shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1`}>
            <div className="flex items-center justify-between">
              <div>
                <p className={`text-sm font-medium ${darkMode ? 'text-slate-400' : 'text-slate-600'} mb-1`}>{stat.label}</p>
                <p className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>{stat.value}</p>
              </div>
              <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.color} shadow-lg`}>
                <stat.icon className="text-white" size={20} />
              </div>
            </div>
          </div>
        ))}
      </div>

        {/* Banner Cards */}
        <div className="space-y-6">
          {filteredBanners.map(banner => (
          <div key={banner.id} className={`group relative overflow-hidden rounded-3xl ${darkMode ? 'bg-slate-800/50' : 'bg-white/50'} backdrop-blur-sm border ${darkMode ? 'border-slate-700/50' : 'border-slate-200/50'} shadow-xl hover:shadow-2xl transition-all duration-500`}>
            <div className="p-8">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-8">
                  <div className="relative">
                    <div className="text-6xl bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 dark:from-slate-700 dark:via-slate-600 dark:to-slate-700 p-6 rounded-3xl shadow-lg">
                      {banner.image}
                    </div>
                    <div className={`absolute -top-2 -right-2 w-6 h-6 rounded-full ${banner.active ? 'bg-green-500' : 'bg-slate-400'} shadow-lg`}>
                      <div className={`w-3 h-3 rounded-full ${banner.active ? 'bg-white animate-pulse' : 'bg-slate-200'} absolute top-1.5 left-1.5`}></div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h4 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                      {banner.title}
                    </h4>
                    <p className={`${darkMode ? 'text-slate-400' : 'text-slate-600'} text-lg max-w-2xl`}>
                      {banner.text}
                    </p>
                    
                    <div className="flex items-center space-x-8 text-sm">
                      <div className={`flex items-center ${darkMode ? 'text-blue-400' : 'text-blue-600'}`}>
                        <Link size={16} className="mr-2" />
                        <span className="font-medium">{banner.link}</span>
                      </div>
                      <div className={`flex items-center ${darkMode ? 'text-green-400' : 'text-green-600'}`}>
                        <Eye size={16} className="mr-2" />
                        <span className="font-medium">{banner.clicks} clicks</span>
                      </div>
                      <div className={`flex items-center ${darkMode ? 'text-purple-400' : 'text-purple-600'}`}>
                        <Activity size={16} className="mr-2" />
                        <span className="font-medium">{banner.impressions} views</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-6">
                  <div className="text-center">
                    <div className={`text-sm font-medium ${darkMode ? 'text-slate-400' : 'text-slate-600'} mb-3`}>Status</div>
                    <button
                      onClick={() => toggleBannerStatus(banner.id)}
                      className={`w-16 h-8 rounded-full transition-all duration-500 ${banner.active ? 'bg-gradient-to-r from-green-400 to-green-600' : 'bg-slate-300 dark:bg-slate-600'} relative shadow-lg`}
                    >
                      <div className={`w-7 h-7 bg-white rounded-full absolute top-0.5 transition-all duration-500 shadow-lg ${banner.active ? 'translate-x-8' : 'translate-x-0.5'}`}>
                        <div className="flex items-center justify-center h-full">
                          {banner.active ? <CheckCircle size={14} className="text-green-600" /> : <X size={14} className="text-slate-400" />}
                        </div>
                      </div>
                    </button>
                  </div>
                  
                  <div className="flex space-x-3">
                    <button 
                      onClick={() => openModal('banner', banner)}
                      className="p-3 text-blue-600 hover:text-blue-800 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-2xl transition-all duration-300 shadow-lg"
                    >
                      <Edit size={20} />
                    </button>
                    <button 
                      onClick={() => handleDelete('banner', banner.id)}
                      className="p-3 text-red-600 hover:text-red-800 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-2xl transition-all duration-300 shadow-lg"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>
              </div>
              
              {/* Performance bar */}
              <div className="mt-8 pt-6 border-t border-slate-200/20 dark:border-slate-700/20">
                <div className="flex items-center justify-between text-sm mb-3">
                  <span className={`font-medium ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>Performance</span>
                  <span className={`font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                    CTR: {((banner.clicks / banner.impressions) * 100 || 0).toFixed(1)}%
                  </span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                  <div 
                    className="h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${Math.min((banner.clicks / banner.impressions) * 100 * 10, 100)}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
          ))}
        </div>
      </div>
    );
  };

  if (!isLoggedIn) {
    return <LoginPage />;
  }

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900' : 'bg-gradient-to-br from-slate-50 via-blue-50/30 to-purple-50/30'} transition-all duration-500`}>
      <Sidebar />
      <div className={`${sidebarOpen ? 'ml-80' : 'ml-20'} transition-all duration-500`}>
        <Header />
        <main className="p-8">
          {activeTab === 'analytics' && <AnalyticsTab />}
          {activeTab === 'customers' && <CustomersTab />}
          {activeTab === 'products' && <ProductsTab />}
          {activeTab === 'banners' && <BannersTab />}
        </main>
      </div>
      <Modal />
      
      <style jsx>{`
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
};

export default AdminPortal;