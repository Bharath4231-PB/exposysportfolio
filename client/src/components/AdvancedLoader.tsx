import { useEffect, useRef } from 'react';
import './AdvancedLoader.css';

interface AdvancedLoaderProps {
  isLoading: boolean;
  onLoadingComplete?: () => void;
}

export default function AdvancedLoader({ isLoading, onLoadingComplete }: AdvancedLoaderProps) {
  const callbackFired = useRef(false);

  useEffect(() => {
    if (!isLoading && !callbackFired.current) {
      callbackFired.current = true;
      const timer = setTimeout(() => {
        onLoadingComplete?.();
      }, 800);
      return () => clearTimeout(timer);
    }
  }, [isLoading, onLoadingComplete]);

  // Build the letters with inline animation-delay for precise control
  const text = 'EXPOSYS DATA LABS';
  let delayIndex = 0;

  const elements = text.split('').map((char, i) => {
    if (char === ' ') {
      return <span key={`space-${i}`} className="space" />;
    }
    const delay = 0.05 + delayIndex * 0.05;
    delayIndex++;
    return (
      <span
        key={`letter-${i}`}
        className="loader-letter"
        style={{ animationDelay: `${delay}s, ${delay}s` }}
      >
        {char}
      </span>
    );
  });

  return (
    <div className={`loader-screen${!isLoading ? ' hide' : ''}`}>
      <div className="loader-wrapper">
        {elements}
        <div className="loader" />
      </div>
      <div className="loader-progress-container">
        <div className="loader-progress-track">
          <div className="loader-progress-fill" />
        </div>
        <span className="loader-progress-text">Loading</span>
      </div>
    </div>
  );
}
