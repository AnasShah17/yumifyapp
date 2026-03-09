import { useEffect } from 'react';

interface WelcomeScreenProps {
  onNext: () => void;
  onSkip: () => void;
  darkMode?: boolean;
  onToggleDarkMode?: () => void;
}

const WelcomeScreen = ({ onNext, onSkip, darkMode, onToggleDarkMode }: WelcomeScreenProps) => {
  useEffect(() => {
    // Add fade-in animation
    const elements = document.querySelectorAll('.welcome-content > *');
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

  const handleButtonClick = (e: React.MouseEvent<HTMLButtonElement>, action: () => void) => {
    // Add ripple effect
    const button = e.currentTarget;
    const ripple = document.createElement('span');
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.classList.add('ripple');
    
    button.appendChild(ripple);
    
    setTimeout(() => {
      ripple.remove();
      action();
    }, 300);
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
        
        <div className="welcome-content">
          {/* Dark Mode Toggle */}
          <div className="dark-mode-toggle" style={{ position: 'absolute', top: '20px', right: '20px' }}>
            <button 
              className="dark-mode-btn"
              onClick={onToggleDarkMode}
              title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {darkMode ? "☀️" : "🌙"}
            </button>
          </div>
          
          <div className="main-icon">
            <i className="fas fa-utensils"></i>
          </div>
          <h1>Welcome to Yumify</h1>
          <h2>choose Your Favourite Food</h2>
          <p>Explore best resturaunts and thousands of dishes</p>
          
          <div className="pagination">
            <span className="dot active"></span>
            <span className="dot"></span>
            <span className="dot"></span>
          </div>
          
          <div className="button-group">
            <button 
              className="btn btn-skip" 
              onClick={(e) => handleButtonClick(e, onSkip)}
            >
              Skip
            </button>
            <button 
              className="btn btn-next" 
              onClick={(e) => handleButtonClick(e, onNext)}
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WelcomeScreen;
