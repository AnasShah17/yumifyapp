import { useState, useEffect } from 'react';

interface User {
  id: string;
  fullName: string;
  email: string;
  createdAt: string;
  phone?: string;
  address?: string;
  preferences?: {
    cuisine: string[];
    dietary: string[];
  };
}

interface MenuItem {
  id: string;
  name: string;
  category: string;
  price: number;
  rating: number;
  description: string;
  image: string;
  time: string;
}

interface Order {
  id: string;
  items: MenuItem[];
  totalAmount: number;
  status: 'pending' | 'preparing' | 'on-the-way' | 'delivered' | 'cancelled';
  orderDate: string;
  deliveryAddress: string;
  paymentMethod: string;
}

interface User {
  fullName: string;
  email: string;
  phone?: string;
  address?: string;
  createdAt: string;
  profilePicture?: string;
}

interface DashboardProps {
  onLogout: () => void;
  onBack?: () => void;
  darkMode?: boolean;
  onToggleDarkMode?: () => void;
}

const DashboardScreen = ({ onLogout, onBack, darkMode, onToggleDarkMode }: DashboardProps) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState('home');
  const [orders, setOrders] = useState<Order[]>([]);
  const [favorites, setFavorites] = useState<MenuItem[]>([]);
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [cart, setCart] = useState<MenuItem[]>([]);
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 1024);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 1024);
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const [showDropdown, setShowDropdown] = useState(false);
  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);
  const [editingProfile, setEditingProfile] = useState(false);
  const [profileData, setProfileData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    profilePicture: ''
  });

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (showDropdown) {
        const dropdownElement = document.querySelector('.dropdown-menu');
        const hamburgerElement = document.querySelector('.hamburger-menu');
        
        if (dropdownElement && !dropdownElement.contains(event.target as Node) &&
            hamburgerElement && !hamburgerElement.contains(event.target as Node)) {
          setShowDropdown(false);
        }
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showDropdown]);

  useEffect(() => {
    const savedUser = localStorage.getItem('yumifyUser');
    if (savedUser) {
      const user = JSON.parse(savedUser);
      setCurrentUser(user);
      setProfileData({
        fullName: user.fullName || '',
        email: user.email || '',
        phone: user.phone || '',
        address: user.address || '',
        profilePicture: user.profilePicture || ''
      });
    }

    // Load data from localStorage
    const savedOrders = localStorage.getItem('yumifyOrders');
    if (savedOrders) {
      setOrders(JSON.parse(savedOrders));
    }

    const savedFavorites = localStorage.getItem('yumifyFavorites');
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }

    const savedCart = localStorage.getItem('yumifyCart');
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }

    // Load menu items
    setMenuItems([
      { id: '1', name: 'Pizza Margherita', category: 'Italian', price: 12.99, rating: 4.5, description: 'Classic Italian pizza with fresh mozzarella and basil', image: '🍕', time: '25-30 min' },
      { id: '2', name: 'Chicken Burger', category: 'Fast Food', price: 8.99, rating: 4.3, description: 'Juicy chicken patty with lettuce and special sauce', image: '🍔', time: '15-20 min' },
      { id: '3', name: 'Caesar Salad', category: 'Healthy', price: 7.99, rating: 4.6, description: 'Fresh romaine lettuce with caesar dressing and croutons', image: '🥗', time: '10-15 min' },
      { id: '4', name: 'Sushi Roll', category: 'Japanese', price: 15.99, rating: 4.8, description: 'Assorted sushi rolls with wasabi and ginger', image: '🍱', time: '30-35 min' },
      { id: '5', name: 'Pasta Alfredo', category: 'Italian', price: 10.99, rating: 4.4, description: 'Creamy alfredo sauce with fettuccine pasta', image: '🍝', time: '20-25 min' },
      { id: '6', name: 'Tacos', category: 'Mexican', price: 9.99, rating: 4.5, description: 'Authentic Mexican tacos with salsa and guacamole', image: '🌮', time: '15-20 min' },
      { id: '7', name: 'Ice Cream', category: 'Desserts', price: 4.99, rating: 4.7, description: 'Vanilla ice cream with chocolate syrup', image: '🍦', time: '5-10 min' },
      { id: '8', name: 'Coffee', category: 'Beverages', price: 3.99, rating: 4.2, description: 'Freshly brewed coffee with your choice of milk', image: '☕', time: '5-10 min' }
    ]);
  }, []);

  useEffect(() => {
    // Save data to localStorage whenever it changes
    localStorage.setItem('yumifyOrders', JSON.stringify(orders));
    localStorage.setItem('yumifyFavorites', JSON.stringify(favorites));
    localStorage.setItem('yumifyCart', JSON.stringify(cart));
    localStorage.setItem('yumifyDarkMode', JSON.stringify(darkMode));
  }, [orders, favorites, cart, darkMode]);

  useEffect(() => {
    const elements = document.querySelectorAll('.dashboard-content > *');
    elements.forEach((element, index) => {
      const htmlElement = element as HTMLElement;
      htmlElement.style.opacity = '0';
      htmlElement.style.transform = 'translateY(20px)';
      htmlElement.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
      
      setTimeout(() => {
        htmlElement.style.opacity = '1';
        htmlElement.style.transform = 'translateY(0)';
      }, index * 100);
    });
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'preparing': return '#FFA500';
      case 'ready': return '#4CAF50';
      case 'on-the-way': return '#2196F3';
      case 'delivered': return '#9C27B0';
      case 'cancelled': return '#F44336';
      default: return '#666';
    }
  };

  const addToCart = (item: MenuItem) => {
    setCart([...cart, item]);
  };

  const removeFromCart = (itemId: string) => {
    setCart(cart.filter(item => item.id !== itemId));
  };

  const placeOrder = () => {
    if (cart.length === 0) return;
    
    const newOrder: Order = {
      id: Date.now().toString(),
      items: [...cart],
      totalAmount: cart.reduce((sum, item) => sum + item.price, 0),
      status: 'pending',
      orderDate: new Date().toISOString(),
      deliveryAddress: currentUser?.address || 'Default Address',
      paymentMethod: 'cash'
    };
    
    setOrders([...orders, newOrder]);
    setCart([]);
    setShowOrderModal(false);
    alert('Order placed successfully!');
  };

  const cancelOrder = (orderId: string) => {
    setOrders(orders.map(order => 
      order.id === orderId ? { ...order, status: 'cancelled' } : order
    ));
    alert('Order cancelled successfully!');
  };

  const toggleFavorite = (item: MenuItem) => {
    if (favorites.find(fav => fav.id === item.id)) {
      setFavorites(favorites.filter(fav => fav.id !== item.id));
    } else {
      setFavorites([...favorites, item]);
    }
  };

  const updateProfile = () => {
    if (currentUser) {
      const updatedUser = { ...currentUser, ...profileData };
      setCurrentUser(updatedUser);
      localStorage.setItem('yumifyUser', JSON.stringify(updatedUser));
      setEditingProfile(false);
      alert('Profile updated successfully!');
    }
  };

  const toggleDarkMode = () => {
    if (onToggleDarkMode) {
      onToggleDarkMode();
    }
  };

  const getTabDisplay = (tab: string) => {
    if (tab === 'home') {
      return currentUser?.profilePicture ? (
        <span className="tab-profile">
          <img src={currentUser.profilePicture} alt="Profile" className="tab-profile-image" />
          <span className="tab-text">Home</span>
        </span>
      ) : (
        <span className="tab-with-text">
          <span>🏠</span>
          <span className="tab-text">Home</span>
        </span>
      );
    } else {
      // For other tabs, show only first letter - no text
      const firstLetter = tab.charAt(0).toUpperCase();
      return (
        <span className="tab-first-letter">{firstLetter}</span>
      );
    }
  };

  const getTabIcon = (tab: string) => {
    switch (tab) {
      case 'home': return '🏠';
      case 'services': return '🍽️';
      case 'orders': return '📦';
      case 'favorites': return '❤️';
      case 'profile': return '👤';
      case 'settings': return '⚙️';
      default: return '📋';
    }
  };

  const handleProfilePictureUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setProfileData({ ...profileData, profilePicture: result });
      };
      reader.readAsDataURL(file);
    }
  };

  const filteredMenu = selectedCategory === 'all' 
    ? menuItems 
    : menuItems.filter(item => item.category === selectedCategory);

  const categories = ['all', ...Array.from(new Set(menuItems.map(item => item.category)))];

  return (
    <div className="screen active">
      <div className="screen-content">
        <div className="heart-icon top-left">
          <i className="fas fa-heart"></i>
        </div>
        <div className="heart-icon top-right">
          <i className="fas fa-heart"></i>
        </div>
        <div className="heart-icon bottom-left">
          <i className="fas fa-heart"></i>
        </div>
        <div className="heart-icon bottom-right">
          <i className="fas fa-heart"></i>
        </div>
        
        <div className={`dashboard-content ${darkMode ? 'dark-mode' : ''}`}>
          {/* Dropdown Overlay */}
          {showDropdown && (
            <div className="dropdown-overlay" onClick={() => setShowDropdown(false)}>
              <div className="dropdown-menu" onClick={(e) => e.stopPropagation()}>
                <div className="dropdown-item" onClick={() => { setActiveTab('home'); setShowDropdown(false); }}>
                  <span className="dropdown-icon">🏠</span>
                  <span className="dropdown-text">Home</span>
                </div>
                <div className="dropdown-item" onClick={() => { setActiveTab('services'); setShowDropdown(false); }}>
                  <span className="dropdown-icon">🍽️</span>
                  <span className="dropdown-text">Services</span>
                </div>
                <div className="dropdown-item" onClick={() => { setActiveTab('orders'); setShowDropdown(false); }}>
                  <span className="dropdown-icon">📦</span>
                  <span className="dropdown-text">Orders</span>
                </div>
                <div className="dropdown-item" onClick={() => { setActiveTab('favorites'); setShowDropdown(false); }}>
                  <span className="dropdown-icon">❤️</span>
                  <span className="dropdown-text">Favorites</span>
                </div>
                <div className="dropdown-item" onClick={() => { setActiveTab('profile'); setShowDropdown(false); }}>
                  <span className="dropdown-icon">👤</span>
                  <span className="dropdown-text">Profile</span>
                </div>
                <div className="dropdown-item" onClick={() => { setActiveTab('settings'); setShowDropdown(false); }}>
                  <span className="dropdown-icon">⚙️</span>
                  <span className="dropdown-text">Settings</span>
                </div>
                <div className="dropdown-divider"></div>
                <div className="dropdown-item logout-item" onClick={() => { onLogout(); setShowDropdown(false); }}>
                  <span className="dropdown-icon">🚪</span>
                  <span className="dropdown-text">Logout</span>
                </div>
              </div>
            </div>
          )}
          {/* Header */}
          <div className="dashboard-header">
            <div className="user-info-header">
              <div className="user-avatar">
                {currentUser?.profilePicture ? (
                  <img src={currentUser.profilePicture} alt="Profile" className="profile-image" />
                ) : (
                  <i className="fas fa-user"></i>
                )}
              </div>
              <div className="user-details">
                <h2>Welcome, {currentUser?.fullName || 'User'}!</h2>
                <p>{currentUser?.email}</p>
              </div>
            </div>
            <div className="header-actions">
              {onBack && (
                <button className="btn btn-back" onClick={onBack}>
                  <i className="fas fa-arrow-left"></i>
                  Back
                </button>
              )}
              <button className="btn btn-cart" onClick={() => setShowOrderModal(true)}>
                <i className="fas fa-shopping-cart"></i>
                Cart ({cart.length})
              </button>
              <div className="dropdown-container">
                {isMobile && (
                  <button 
                    className="hamburger-menu"
                    onClick={(e) => { e.stopPropagation(); setShowDropdown(!showDropdown); }}
                  >
                    ☰
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="dashboard-tabs">
            <button 
              className={`tab ${activeTab === 'home' ? 'active' : ''}`}
              onClick={() => setActiveTab('home')}
            >
              {getTabDisplay('home')}
            </button>
            <button 
              className={`tab ${activeTab === 'services' ? 'active' : ''}`}
              onClick={() => setActiveTab('services')}
            >
              {getTabDisplay('services')}
            </button>
            <button 
              className={`tab ${activeTab === 'orders' ? 'active' : ''}`}
              onClick={() => setActiveTab('orders')}
            >
              {getTabDisplay('orders')}
            </button>
            <button 
              className={`tab ${activeTab === 'favorites' ? 'active' : ''}`}
              onClick={() => setActiveTab('favorites')}
            >
              {getTabDisplay('favorites')}
            </button>
            <button 
              className={`tab ${activeTab === 'profile' ? 'active' : ''}`}
              onClick={() => setActiveTab('profile')}
            >
              {getTabDisplay('profile')}
            </button>
            <button 
              className={`tab ${activeTab === 'settings' ? 'active' : ''}`}
              onClick={() => setActiveTab('settings')}
            >
              {getTabDisplay('settings')}
            </button>
          </div>
          <div className="tab-content">
            {activeTab === 'home' && (
              <div className="home-content">
                <div className="stats-grid">
                  <div className="stat-card">
                    <i className="fas fa-shopping-bag"></i>
                    <h3>Total Orders</h3>
                    <p className="stat-number">{orders.length}</p>
                  </div>
                  <div className="stat-card">
                    <i className="fas fa-heart"></i>
                    <h3>Favorites</h3>
                    <p className="stat-number">{favorites.length}</p>
                  </div>
                  <div className="stat-card">
                    <i className="fas fa-calendar"></i>
                    <h3>Member Since</h3>
                    <p className="stat-number">
                      {currentUser ? new Date(currentUser.createdAt).toLocaleDateString() : 'N/A'}
                    </p>
                  </div>
                  <div className="stat-card">
                    <i className="fas fa-star"></i>
                    <h3>Loyalty Points</h3>
                    <p className="stat-number">250</p>
                  </div>
                </div>

                <div className="quick-actions">
                  <h3>Quick Actions</h3>
                  <div className="action-buttons">
                    <button className="action-btn" onClick={() => setActiveTab('services')}>
                      <i className="fas fa-utensils"></i>
                      Order Food
                    </button>
                    <button className="action-btn" onClick={() => setActiveTab('orders')}>
                      <i className="fas fa-receipt"></i>
                      Track Order
                    </button>
                    <button className="action-btn" onClick={() => setActiveTab('favorites')}>
                      <i className="fas fa-heart"></i>
                      View Favorites
                    </button>
                  </div>
                </div>

                <div className="recent-activity">
                  <h3>Recent Orders</h3>
                  <div className="activity-list">
                    {orders.slice(0, 3).map(order => (
                      <div key={order.id} className="activity-item">
                        <div className="activity-icon">
                          <i className="fas fa-utensils"></i>
                        </div>
                        <div className="activity-details">
                          <p className="activity-title">{order.items.length} items</p>
                          <p className="activity-meta">{new Date(order.orderDate).toLocaleDateString()} • {order.status}</p>
                        </div>
                        <div className="activity-price">${order.totalAmount.toFixed(2)}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'services' && (
              <div className="services-content">
                <h3>Order Food</h3>
                
                {/* Category Dropdown */}
                <div className="category-dropdown-container">
                  <button className="category-dropdown-btn" onClick={() => setShowCategoryDropdown(!showCategoryDropdown)}>
                    <span className="category-dropdown-text">
                      {selectedCategory === 'all' ? '🍽️ All Categories' : `🍽️ ${selectedCategory}`}
                    </span>
                    <i className={`fas fa-chevron-${showCategoryDropdown ? 'up' : 'down'}`}></i>
                  </button>
                  {showCategoryDropdown && (
                    <div className="category-dropdown-menu">
                      {categories.map(category => (
                        <div 
                          key={category}
                          className="category-dropdown-item"
                          onClick={() => {
                            setSelectedCategory(category);
                            setShowCategoryDropdown(false);
                          }}
                        >
                          <span className="category-dropdown-icon">
                            {category === 'all' ? '🍽️' : '🍴'}
                          </span>
                          <span className="category-dropdown-text">
                            {category === 'all' ? 'All Categories' : category}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                
                <div className="menu-grid">
                  {filteredMenu.map(item => (
                    <div key={item.id} className="menu-card">
                      <div className="menu-image">{item.image}</div>
                      <div className="menu-info">
                        <h4>{item.name}</h4>
                        <p className="menu-category">{item.category}</p>
                        <p className="menu-description">{item.description}</p>
                        <div className="menu-meta">
                          <span className="menu-price">${item.price.toFixed(2)}</span>
                          <span className="menu-time">{item.time}</span>
                        </div>
                        <div className="menu-actions">
                          <button 
                            className="favorite-btn"
                            onClick={() => toggleFavorite(item)}
                          >
                            <i className={`fas fa-heart ${favorites.find(fav => fav.id === item.id) ? 'active' : ''}`}></i>
                          </button>
                          <button 
                            className="add-to-cart-btn"
                            onClick={() => addToCart(item)}
                          >
                            <i className="fas fa-plus"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'orders' && (
              <div className="orders-content">
                <h3>Order History</h3>
                <div className="orders-list">
                  {orders.length === 0 ? (
                    <p>No orders yet</p>
                  ) : (
                    orders.map(order => (
                      <div key={order.id} className="order-card">
                        <div className="order-info">
                          <h4>Order #{order.id}</h4>
                          <p>Date: {new Date(order.orderDate).toLocaleDateString()}</p>
                          <p>Address: {order.deliveryAddress}</p>
                          <div className="order-items">
                            {order.items.map((item, index) => (
                              <span key={index}>{item.image} {item.name}</span>
                            ))}
                          </div>
                        </div>
                        <div className="order-details">
                          <div className="order-status" style={{ color: getStatusColor(order.status) }}>
                            {order.status.charAt(0).toUpperCase() + order.status.slice(1).replace('-', ' ')}
                          </div>
                          <div className="order-price">${order.totalAmount.toFixed(2)}</div>
                          <div className="order-payment">{order.paymentMethod}</div>
                          {order.status !== 'cancelled' && order.status !== 'delivered' && (
                            <button 
                              className="cancel-order-btn"
                              onClick={() => cancelOrder(order.id)}
                            >
                              Cancel Order
                            </button>
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {activeTab === 'favorites' && (
              <div className="favorites-content">
                <h3>Favorite Foods</h3>
                <div className="favorites-grid">
                  {favorites.map(fav => (
                    <div key={fav.id} className="favorite-card">
                      <div className="favorite-image">{fav.image}</div>
                      <h4>{fav.name}</h4>
                      <p className="favorite-category">{fav.category}</p>
                      <div className="favorite-rating">
                        <i className="fas fa-star"></i>
                        <span>{fav.rating}</span>
                      </div>
                      <button 
                        className="add-to-cart-btn"
                        onClick={() => addToCart(fav)}
                      >
                        <i className="fas fa-plus"></i>
                        Add to Cart
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'profile' && (
              <div className="profile-content">
                <h3>Profile</h3>
                <div className="profile-card">
                  <div className="profile-avatar">
                    {currentUser?.profilePicture ? (
                      <img src={currentUser.profilePicture} alt="Profile" className="profile-image" />
                    ) : (
                      <i className="fas fa-user"></i>
                    )}
                  </div>
                  {editingProfile ? (
                    <div className="profile-edit-form">
                      <div className="form-group">
                        <label>Profile Picture</label>
                        <input 
                          type="file"
                          accept="image/*"
                          onChange={handleProfilePictureUpload}
                        />
                        {profileData.profilePicture && (
                          <div className="profile-preview">
                            <img src={profileData.profilePicture} alt="Preview" className="preview-image" />
                            <button 
                              className="remove-picture-btn"
                              onClick={() => setProfileData({...profileData, profilePicture: ''})}
                            >
                              <i className="fas fa-times"></i>
                            </button>
                          </div>
                        )}
                      </div>
                      <div className="form-group">
                        <label>Full Name</label>
                        <input 
                          type="text"
                          value={profileData.fullName}
                          onChange={(e) => setProfileData({...profileData, fullName: e.target.value})}
                        />
                      </div>
                      <div className="form-group">
                        <label>Email</label>
                        <input 
                          type="email"
                          value={profileData.email}
                          onChange={(e) => setProfileData({...profileData, email: e.target.value})}
                        />
                      </div>
                      <div className="form-group">
                        <label>Phone</label>
                        <input 
                          type="tel"
                          value={profileData.phone}
                          onChange={(e) => setProfileData({...profileData, phone: e.target.value})}
                        />
                      </div>
                      <div className="form-group">
                        <label>Address</label>
                        <input 
                          type="text"
                          value={profileData.address}
                          onChange={(e) => setProfileData({...profileData, address: e.target.value})}
                        />
                      </div>
                      <div className="profile-edit-actions">
                        <button className="btn btn-save" onClick={updateProfile}>
                          <i className="fas fa-save"></i>
                          Save
                        </button>
                        <button className="btn btn-cancel" onClick={() => setEditingProfile(false)}>
                          <i className="fas fa-times"></i>
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="profile-info">
                      <div className="info-row">
                        <strong>Full Name:</strong>
                        <span>{currentUser?.fullName || 'N/A'}</span>
                      </div>
                      <div className="info-row">
                        <strong>Email:</strong>
                        <span>{currentUser?.email || 'N/A'}</span>
                      </div>
                      <div className="info-row">
                        <strong>Phone:</strong>
                        <span>{currentUser?.phone || 'N/A'}</span>
                      </div>
                      <div className="info-row">
                        <strong>Address:</strong>
                        <span>{currentUser?.address || 'N/A'}</span>
                      </div>
                      <div className="info-row">
                        <strong>Member Since:</strong>
                        <span>{currentUser ? new Date(currentUser.createdAt).toLocaleDateString() : 'N/A'}</span>
                      </div>
                      <button className="btn btn-edit-profile" onClick={() => setEditingProfile(true)}>
                        <i className="fas fa-edit"></i>
                        Edit Profile
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'settings' && (
              <div className="settings-content">
                <h3>Settings</h3>
                <div className="settings-grid">
                  <div className="setting-card">
                    <i className="fas fa-bell"></i>
                    <h4>Notifications</h4>
                    <p>Manage your notification preferences</p>
                    <label className="switch">
                      <input type="checkbox" defaultChecked />
                      <span className="slider"></span>
                    </label>
                  </div>
                  <div className="setting-card">
                    <i className="fas fa-lock"></i>
                    <h4>Privacy</h4>
                    <p>Control your privacy settings</p>
                    <label className="switch">
                      <input type="checkbox" defaultChecked />
                      <span className="slider"></span>
                    </label>
                  </div>
                  <div className="setting-card">
                    <i className="fas fa-credit-card"></i>
                    <h4>Payment Methods</h4>
                    <p>Manage your payment options</p>
                    <button className="btn-setting">Manage</button>
                  </div>
                  <div className="setting-card">
                    <i className="fas fa-map-marker-alt"></i>
                    <h4>Delivery Addresses</h4>
                    <p>Manage your delivery addresses</p>
                    <button className="btn-setting">Manage</button>
                  </div>
                  <div className="setting-card">
                    <i className="fas fa-language"></i>
                    <h4>Language</h4>
                    <p>Choose your preferred language</p>
                    <select className="setting-select">
                      <option>English</option>
                      <option>Spanish</option>
                      <option>French</option>
                      <option>German</option>
                    </select>
                  </div>
                  <div className="setting-card">
                    <i className="fas fa-moon"></i>
                    <h4>Dark Mode</h4>
                    <p>Toggle dark mode theme</p>
                    <label className="switch">
                      <input type="checkbox" checked={darkMode} onChange={toggleDarkMode} />
                      <span className="slider"></span>
                    </label>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Order Modal */}
          {showOrderModal && (
            <div className="modal-overlay">
              <div className="modal-content">
                <div className="modal-header">
                  <h3>Your Cart</h3>
                  <button className="modal-close" onClick={() => setShowOrderModal(false)}>
                    <i className="fas fa-times"></i>
                  </button>
                </div>
                <div className="modal-body">
                  {cart.length === 0 ? (
                    <p>Your cart is empty</p>
                  ) : (
                    <>
                      <div className="cart-items">
                        {cart.map((item, index) => (
                          <div key={index} className="cart-item">
                            <span className="cart-item-image">{item.image}</span>
                            <span className="cart-item-name">{item.name}</span>
                            <span className="cart-item-price">${item.price.toFixed(2)}</span>
                            <button 
                              className="cart-remove"
                              onClick={() => removeFromCart(item.id)}
                            >
                              <i className="fas fa-times"></i>
                            </button>
                          </div>
                        ))}
                      </div>
                      <div className="cart-total">
                        <strong>Total: ${cart.reduce((sum, item) => sum + item.price, 0).toFixed(2)}</strong>
                      </div>
                    </>
                  )}
                </div>
                <div className="modal-footer">
                  <button 
                    className="btn btn-place-order"
                    onClick={placeOrder}
                    disabled={cart.length === 0}
                  >
                    Place Order
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DashboardScreen;
