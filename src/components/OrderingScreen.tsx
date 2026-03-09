import { useEffect } from 'react';

interface OrderingScreenProps {
  onNext: () => void;
  onSkip: () => void;
  onBack?: () => void;
  darkMode?: boolean;
  onToggleDarkMode?: () => void;
}

const OrderingScreen = ({ onNext, onSkip, onBack, darkMode, onToggleDarkMode }: OrderingScreenProps) => {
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
          <div className="main-icon">
            <i className="fas fa-shopping-cart"></i>
          </div>
          <h2>Quick and Easy Ordering</h2>
          <p>Pick your food and order your quickly delivery</p>
          
          <div className="pagination">
            <span className="dot"></span>
            <span className="dot active"></span>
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

export default OrderingScreen;
