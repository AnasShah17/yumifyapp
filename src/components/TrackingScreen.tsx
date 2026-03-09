import { useEffect } from 'react';

interface TrackingScreenProps {
  onGetStarted: () => void;
  onBack?: () => void;
  darkMode?: boolean;
  onToggleDarkMode?: () => void;
}

const TrackingScreen = ({ onGetStarted, onBack, darkMode, onToggleDarkMode }: TrackingScreenProps) => {
  useEffect(() => {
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
          <div className="delivery-illustration">
            <div className="scooter">
              <i className="fas fa-motorcycle"></i>
              <div className="delivery-box">
                <i className="fas fa-box"></i>
              </div>
            </div>
          </div>
          <h2>Track your Order</h2>
          <p>Get real time tracking and notification</p>
          
          <div className="pagination">
            <span className="dot"></span>
            <span className="dot"></span>
            <span className="dot active"></span>
          </div>
          
          <button 
            className="btn btn-get-started" 
            onClick={(e) => handleButtonClick(e, onGetStarted)}
          >
            Get Started
          </button>
        </div>
      </div>
    </div>
  );
};

export default TrackingScreen;
