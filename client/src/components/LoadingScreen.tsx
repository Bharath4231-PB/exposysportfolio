import { useEffect, useState } from 'react';

export default function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  if (!isLoading) return null;

  return (
    <div className="netflix-loader">
      <div className="flex flex-col items-center gap-6">
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="netflix-bar" />
          ))}
        </div>
        <div className="netflix-text">Loading Exposys...</div>
      </div>
    </div>
  );
}
