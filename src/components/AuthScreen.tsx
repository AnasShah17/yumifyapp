import { useState, useEffect } from 'react';

interface User {
  id: string;
  fullName: string;
  email: string;
  createdAt: string;
  profilePicture?: string;
}

interface AuthScreenProps {
  onLoginSuccess?: () => void;
  onBack?: () => void;
  darkMode?: boolean;
  onToggleDarkMode?: () => void;
}

const AuthScreen = ({ onLoginSuccess, onBack, darkMode, onToggleDarkMode }: AuthScreenProps) => {
  const [isLogin, setIsLogin] = useState(true);
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [showSignupPassword, setShowSignupPassword] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  useEffect(() => {
    // Check if user is already logged in
    const savedUser = localStorage.getItem('yumifyUser');
    if (savedUser) {
      const user = JSON.parse(savedUser);
      setCurrentUser(user);
      // If user is logged in, navigate to dashboard
      if (onLoginSuccess) {
        onLoginSuccess();
      }
    }
  }, [onLoginSuccess]);

  useEffect(() => {
    const elements = document.querySelectorAll('.auth-content > *');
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

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.currentTarget as HTMLFormElement;
    const email = (form.querySelector('input[type="email"]') as HTMLInputElement)?.value;
    const password = (form.querySelector('input[type="password"]') as HTMLInputElement)?.value;
    
    if (email && password) {
      // Get users from localStorage
      const users = JSON.parse(localStorage.getItem('yumifyUsers') || '[]');
      const user = users.find((u: any) => u.email === email && u.password === password);
      
      if (user) {
        // Save current user session
        const userSession = {
          id: user.id,
          fullName: user.fullName,
          email: user.email,
          createdAt: user.createdAt,
          profilePicture: user.profilePicture
        };
        localStorage.setItem('yumifyUser', JSON.stringify(userSession));
        setCurrentUser(userSession);
        alert(`Welcome back, ${user.fullName}! Login successful.`);
        
        // Navigate to dashboard
        if (onLoginSuccess) {
          onLoginSuccess();
        }
        
        // Reset form
        form.reset();
      } else {
        alert('Invalid email or password. Please try again or sign up.');
      }
    }
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.currentTarget as HTMLFormElement;
    const fullName = (form.querySelector('input[type="text"]') as HTMLInputElement)?.value;
    const email = (form.querySelector('input[type="email"]') as HTMLInputElement)?.value;
    const password = (form.querySelector('input[type="password"]') as HTMLInputElement)?.value;
    
    if (fullName && email && password) {
      // Get existing users
      const users = JSON.parse(localStorage.getItem('yumifyUsers') || '[]');
      
      // Check if user already exists
      if (users.find((u: any) => u.email === email)) {
        alert('An account with this email already exists. Please login.');
        setIsLogin(true);
        return;
      }
      
      // Create new user
      const newUser = {
        id: Date.now().toString(),
        fullName,
        email,
        password,
        createdAt: new Date().toISOString()
      };
      
      // Save user to localStorage
      users.push(newUser);
      localStorage.setItem('yumifyUsers', JSON.stringify(users));
      
      // Auto-login after signup
      const userSession = {
        id: newUser.id,
        fullName: newUser.fullName,
        email: newUser.email,
        createdAt: newUser.createdAt
      };
      localStorage.setItem('yumifyUser', JSON.stringify(userSession));
      setCurrentUser(userSession);
      
      alert(`Account created successfully! Welcome, ${fullName}!`);
        
        // Navigate to dashboard
        if (onLoginSuccess) {
          onLoginSuccess();
        }
        
        // Reset form
        form.reset();
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('yumifyUser');
    setCurrentUser(null);
    alert('Logged out successfully!');
  };

  const openGoogle = () => {
    // For demo purposes, simulate Google OAuth login
    alert('Simulating Google login...');
    
    // Simulate getting user data from Google OAuth
    setTimeout(() => {
      const mockGoogleUser = {
        id: 'google_' + Date.now().toString(),
        fullName: 'Google User',
        email: 'user@gmail.com',
        createdAt: new Date().toISOString(),
        profilePicture: 'https://picsum.photos/seed/google/100/100.jpg'
      };
      
      // Check if user already exists
      const users = JSON.parse(localStorage.getItem('yumifyUsers') || '[]');
      const existingUser = users.find((u: any) => u.email === mockGoogleUser.email);
      
      if (!existingUser) {
        // Create new user from Google data
        users.push({
          ...mockGoogleUser,
          password: 'google_oauth_' + Date.now().toString()
        });
        localStorage.setItem('yumifyUsers', JSON.stringify(users));
      }
      
      // Save current user session
      const userSession = {
        id: mockGoogleUser.id,
        fullName: mockGoogleUser.fullName,
        email: mockGoogleUser.email,
        createdAt: mockGoogleUser.createdAt,
        profilePicture: mockGoogleUser.profilePicture
      };
      localStorage.setItem('yumifyUser', JSON.stringify(userSession));
      setCurrentUser(userSession);
      
      alert(`Welcome, ${mockGoogleUser.fullName}! Successfully logged in with Google.`);
      
      // Navigate to dashboard
      if (onLoginSuccess) {
        onLoginSuccess();
      }
    }, 1500);
  };

  const openFacebook = () => {
    // For demo purposes, simulate Facebook OAuth login
    alert('Simulating Facebook login...');
    
    // Simulate getting user data from Facebook OAuth
    setTimeout(() => {
      const mockFacebookUser = {
        id: 'facebook_' + Date.now().toString(),
        fullName: 'Facebook User',
        email: 'user@facebook.com',
        createdAt: new Date().toISOString(),
        profilePicture: 'https://picsum.photos/seed/facebook/100/100.jpg'
      };
      
      // Check if user already exists
      const users = JSON.parse(localStorage.getItem('yumifyUsers') || '[]');
      const existingUser = users.find((u: any) => u.email === mockFacebookUser.email);
      
      if (!existingUser) {
        // Create new user from Facebook data
        users.push({
          ...mockFacebookUser,
          password: 'facebook_oauth_' + Date.now().toString()
        });
        localStorage.setItem('yumifyUsers', JSON.stringify(users));
      }
      
      // Save current user session
      const userSession = {
        id: mockFacebookUser.id,
        fullName: mockFacebookUser.fullName,
        email: mockFacebookUser.email,
        createdAt: mockFacebookUser.createdAt,
        profilePicture: mockFacebookUser.profilePicture
      };
      localStorage.setItem('yumifyUser', JSON.stringify(userSession));
      setCurrentUser(userSession);
      
      alert(`Welcome, ${mockFacebookUser.fullName}! Successfully logged in with Facebook.`);
      
      // Navigate to dashboard
      if (onLoginSuccess) {
        onLoginSuccess();
      }
    }, 1500);
  };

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
        
        <div className="auth-content">
          {currentUser ? (
            // User is logged in - show profile
            <div className="user-profile">
              <div className="logo">
                <div className="heart-logo">
                  <i className="fas fa-heart"></i>
                </div>
              </div>
              
              <h1>Welcome, {currentUser.fullName}!</h1>
              <p className="subtitle">You are successfully logged in</p>
              
              <div className="user-info">
                <div className="info-item">
                  <i className="fas fa-envelope"></i>
                  <span>{currentUser.email}</span>
                </div>
                <div className="info-item">
                  <i className="fas fa-calendar"></i>
                  <span>Member since {new Date(currentUser.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
              
              <button className="btn btn-auth" onClick={handleLogout}>
                <i className="fas fa-sign-out-alt"></i>
                Logout
              </button>
            </div>
          ) : (
            // User is not logged in - show login/signup
            <>
              <div className="logo">
                <div className="heart-logo">
                  <i className="fas fa-heart"></i>
                </div>
              </div>
              
              <h1>WELCOME BACK</h1>
              <p className="subtitle">Login To Your Yumify Account</p>
              
              <div className="auth-tabs">
                <button 
                  className={`auth-tab ${isLogin ? 'active' : ''}`} 
                  onClick={() => setIsLogin(true)}
                >
                  Login
                </button>
                <button 
                  className={`auth-tab ${!isLogin ? 'active' : ''}`} 
                  onClick={() => setIsLogin(false)}
                >
                  Sign up
                </button>
              </div>
              
              {isLogin ? (
                <form className="auth-form active" onSubmit={handleLogin}>
                  <div className="input-group">
                    <i className="fas fa-envelope"></i>
                    <input type="email" placeholder="Email Address" required />
                  </div>
                  <div className="input-group">
                    <i className="fas fa-lock"></i>
                    <input 
                      type={showLoginPassword ? "text" : "password"} 
                      placeholder="Password" 
                      required 
                    />
                    <i 
                      className={`fas ${showLoginPassword ? 'fa-eye-slash' : 'fa-eye'} toggle-password`}
                      onClick={() => setShowLoginPassword(!showLoginPassword)}
                    ></i>
                  </div>
                  <a href="#" className="forgot-password">Forgot password?</a>
                  <button type="submit" className="btn btn-auth">Login</button>
                </form>
              ) : (
                <form className="auth-form active" onSubmit={handleSignup}>
                  <div className="input-group">
                    <i className="fas fa-user"></i>
                    <input type="text" placeholder="Full name" required />
                  </div>
                  <div className="input-group">
                    <i className="fas fa-envelope"></i>
                    <input type="email" placeholder="Email Address" required />
                  </div>
                  <div className="input-group">
                    <i className="fas fa-lock"></i>
                    <input 
                      type={showSignupPassword ? "text" : "password"} 
                      placeholder="Password" 
                      required 
                    />
                    <i 
                      className={`fas ${showSignupPassword ? 'fa-eye-slash' : 'fa-eye'} toggle-password`}
                      onClick={() => setShowSignupPassword(!showSignupPassword)}
                    ></i>
                  </div>
                  <button type="submit" className="btn btn-auth">Sign Up</button>
                </form>
              )}
              
              <div className="divider">
                <span>OR</span>
              </div>
              
              <div className="social-buttons">
                <button className="btn btn-social btn-google" onClick={openGoogle}>
                  <i className="fab fa-google"></i>
                  <span className="social-text">Google</span>
                </button>
                <button className="btn btn-social btn-facebook" onClick={openFacebook}>
                  <i className="fab fa-facebook-f"></i>
                  <span className="social-text">Facebook</span>
                </button>
              </div>
              
              <p className="switch-auth">
                <span>{isLogin ? "Dont have an account?" : "Already have an account?"}</span>
                <a href="#" onClick={(e) => { e.preventDefault(); setIsLogin(!isLogin); }}>
                  {isLogin ? "sign up" : "login"}
                </a>
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default AuthScreen;
