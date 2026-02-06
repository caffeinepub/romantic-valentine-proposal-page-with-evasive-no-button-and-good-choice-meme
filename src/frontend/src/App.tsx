import { useState, useRef, useEffect } from 'react';
import { Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function App() {
  const [accepted, setAccepted] = useState(false);
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 });
  const noButtonRef = useRef<HTMLButtonElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Initialize No button position to center-right
  useEffect(() => {
    if (noButtonRef.current && containerRef.current) {
      const container = containerRef.current.getBoundingClientRect();
      const button = noButtonRef.current.getBoundingClientRect();
      setNoButtonPosition({
        x: container.width / 2 + 60,
        y: container.height / 2 - button.height / 2,
      });
    }
  }, []);

  const moveNoButton = () => {
    if (!containerRef.current || !noButtonRef.current) return;

    const container = containerRef.current.getBoundingClientRect();
    const button = noButtonRef.current.getBoundingClientRect();

    // Calculate safe bounds (keep button fully visible)
    const maxX = container.width - button.width - 20;
    const maxY = container.height - button.height - 20;
    const minX = 20;
    const minY = 20;

    // Generate random position within bounds
    const newX = Math.random() * (maxX - minX) + minX;
    const newY = Math.random() * (maxY - minY) + minY;

    setNoButtonPosition({ x: newX, y: newY });
  };

  const handleYesClick = () => {
    setAccepted(true);
  };

  if (accepted) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-romantic-light via-romantic-medium to-romantic-accent p-4">
        <div className="max-w-2xl w-full text-center space-y-8 animate-in fade-in duration-700">
          <div className="space-y-4">
            <Heart className="w-20 h-20 mx-auto text-romantic-dark animate-pulse" fill="currentColor" />
            <h1 className="text-4xl md:text-6xl font-bold text-romantic-dark font-display">
              Perfect Choice! 💕
            </h1>
            <p className="text-xl md:text-2xl text-romantic-dark/80 font-medium">
              I knew you'd say yes!
            </p>
          </div>
          
          <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-romantic-dark/10 bg-white">
            <img 
              src="/assets/generated/good-choice-meme.dim_1024x1024.png" 
              alt="Good choice meme"
              className="w-full h-auto"
            />
          </div>

          <footer className="pt-8 text-romantic-dark/60 text-sm">
            © 2026. Built with <Heart className="inline w-4 h-4 mx-1" fill="currentColor" /> using{' '}
            <a 
              href="https://caffeine.ai" 
              target="_blank" 
              rel="noopener noreferrer"
              className="underline hover:text-romantic-dark transition-colors"
            >
              caffeine.ai
            </a>
          </footer>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-romantic-light via-romantic-medium to-romantic-accent p-4 overflow-hidden">
      <div className="max-w-2xl w-full text-center space-y-12 animate-in fade-in duration-500">
        {/* Floating hearts decoration */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(8)].map((_, i) => (
            <Heart
              key={i}
              className="absolute text-romantic-dark/10 animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                width: `${20 + Math.random() * 40}px`,
                height: `${20 + Math.random() * 40}px`,
                animationDelay: `${i * 0.5}s`,
                animationDuration: `${3 + Math.random() * 2}s`,
              }}
              fill="currentColor"
            />
          ))}
        </div>

        {/* Main content */}
        <div className="relative z-10 space-y-8">
          <div className="space-y-4">
            <Heart className="w-24 h-24 mx-auto text-romantic-dark animate-pulse" fill="currentColor" />
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-romantic-dark font-display leading-tight">
              Will you be my Valentine?
            </h1>
            <p className="text-lg md:text-xl text-romantic-dark/70 font-medium">
              Choose wisely... 💖
            </p>
          </div>

          {/* Button container */}
          <div 
            ref={containerRef}
            className="relative w-full h-64 md:h-80"
          >
            {/* Yes button - always centered */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 -ml-32">
              <Button
                onClick={handleYesClick}
                size="lg"
                className="text-xl md:text-2xl px-12 py-8 h-auto bg-romantic-dark hover:bg-romantic-dark/90 text-white shadow-2xl hover:shadow-romantic-dark/50 transition-all duration-300 hover:scale-110 rounded-2xl font-bold"
              >
                Yes! 💕
              </Button>
            </div>

            {/* No button - moves away */}
            <button
              ref={noButtonRef}
              onPointerEnter={moveNoButton}
              onPointerMove={moveNoButton}
              onTouchStart={(e) => {
                e.preventDefault();
                moveNoButton();
              }}
              onPointerDown={(e) => {
                e.preventDefault();
                moveNoButton();
              }}
              style={{
                position: 'absolute',
                left: `${noButtonPosition.x}px`,
                top: `${noButtonPosition.y}px`,
                transition: 'all 0.3s ease-out',
              }}
              className="text-xl md:text-2xl px-12 py-4 bg-romantic-muted hover:bg-romantic-muted/80 text-romantic-dark/70 shadow-lg rounded-2xl font-bold border-2 border-romantic-dark/20 cursor-pointer touch-none"
            >
              No
            </button>
          </div>

          <p className="text-sm md:text-base text-romantic-dark/50 italic">
            Hint: The "No" button is a bit shy... 😉
          </p>
        </div>

        <footer className="relative z-10 pt-8 text-romantic-dark/60 text-sm">
          © 2026. Built with <Heart className="inline w-4 h-4 mx-1" fill="currentColor" /> using{' '}
          <a 
            href="https://caffeine.ai" 
            target="_blank" 
            rel="noopener noreferrer"
            className="underline hover:text-romantic-dark transition-colors"
          >
            caffeine.ai
          </a>
        </footer>
      </div>
    </div>
  );
}
