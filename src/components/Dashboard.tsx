import React, { useState, useRef, useEffect } from 'react';
import { LogOut } from 'lucide-react';
import { User } from '../types/auth';
import { navigationItems } from '../config/navigation';
import { cleanupOrphanedFiles } from '../utils/cleanupOrphanedFiles';

interface DashboardProps {
  user: User;
  onSignOut: () => void;
}

export function Dashboard({ user, onSignOut }: DashboardProps) {
  const [currentView, setCurrentView] = useState<string | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const desktopMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (user.email === 'absullivan@proton.me') {
      cleanupOrphanedFiles().then(result => {
        if (result.success && result.count > 0) {
          console.log(`Cleaned up ${result.count} orphaned files`);
        }
      });
    }
  }, [user.email]);

  const handleLogoClick = () => {
    setCurrentView(null);
  };

  const handleNavItemClick = (navId: string) => {
    setCurrentView(navId);
    setIsMenuOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const isMobileMenuClick = mobileMenuRef.current?.contains(event.target as Node);
      const isDesktopMenuClick = desktopMenuRef.current?.contains(event.target as Node);

      if (!isMobileMenuClick && !isDesktopMenuClick) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div 
      className="min-h-screen bg-cover bg-center bg-no-repeat bg-fixed relative"
      style={{ 
        backgroundImage: 'url("/images/CKB.jpg")',
        backgroundBlendMode: 'normal'
      }}
    >
      {/* Content */}
      <div className="relative z-10">
        {/* Header */}
        <nav>
          {/* Mobile Header */}
          <div className="lg:hidden max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex justify-between h-16">
              <div className="flex items-center space-x-4">
                <button
                  onClick={handleLogoClick}
                  className="flex items-center focus:outline-none hover:opacity-80 transition-opacity"
                  aria-label="Refresh page"
                >
                  <img
                    src="/icons/noun-lomo.svg"
                    alt="App Logo"
                    className="w-12 h-12"
                  />
                </button>
              </div>

              <div className="flex items-center space-x-4">
                <div className="relative" ref={mobileMenuRef}>
                  <button
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className="inline-flex items-center px-3 py-2 border border-transparent text-sm font-medium rounded-md text-white hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
                    aria-label="Navigation menu"
                  >
                    <img
                      src="/icons/noun-helm.svg"
                      alt="Menu"
                      className="w-12 h-12"
                    />
                  </button>
                  {isMenuOpen && (
                    <div className="absolute right-0 mt-2 w-72 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-50">
                      <div className="py-2" role="menu" aria-orientation="vertical">
                        {navigationItems.map((item) => (
                          <button
                            key={item.id}
                            onClick={() => handleNavItemClick(item.id)}
                            className="flex items-center w-full px-6 py-3 text-base text-gray-700 hover:bg-gray-100 hover:text-gray-900 transition-colors font-['Space_Mono']"
                            role="menuitem"
                          >
                            <img
                              src={item.iconPath}
                              alt={item.label}
                              className="h-6 w-6 mr-4"
                            />
                            {item.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
                <button
                  onClick={onSignOut}
                  className="inline-flex items-center px-3 py-2 border border-transparent text-sm font-medium rounded-md text-white hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
                >
                  <LogOut className="h-8 w-8 text-white" />
                </button>
              </div>
            </div>
          </div>

          {/* Desktop Header - Absolute Positioning */}
          <div className="hidden lg:block">
            {/* Left corner - Camera icon */}
            <div className="fixed top-4 left-4 z-20">
              <button
                onClick={handleLogoClick}
                className="inline-flex items-center px-3 py-2 border border-transparent text-sm font-medium rounded-md text-white hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
                aria-label="Go to main screen"
              >
                <img
                  src="/icons/noun-lomo.svg"
                  alt="Camera"
                  className="w-12 h-12"
                />
              </button>
            </div>

            {/* Right corner - Menu and Logout */}
            <div className="fixed top-4 right-4 z-20 flex items-center space-x-4">
              <div className="relative" ref={desktopMenuRef}>
                <button
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  className="inline-flex items-center px-3 py-2 border border-transparent text-sm font-medium rounded-md text-white hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
                  aria-label="Navigation menu"
                >
                  <img
                    src="/icons/noun-helm.svg"
                    alt="Menu"
                    className="w-12 h-12"
                  />
                </button>
                {isMenuOpen && (
                  <div className="absolute right-0 mt-2 w-72 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-50">
                    <div className="py-2" role="menu" aria-orientation="vertical">
                      {navigationItems.map((item) => (
                        <button
                          key={item.id}
                          onClick={() => handleNavItemClick(item.id)}
                          className="flex items-center w-full px-6 py-3 text-base text-gray-700 hover:bg-gray-100 hover:text-gray-900 transition-colors font-['Space_Mono']"
                          role="menuitem"
                        >
                          <img
                            src={item.iconPath}
                            alt={item.label}
                            className="h-6 w-6 mr-4"
                          />
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              <button
                onClick={onSignOut}
                className="inline-flex items-center px-3 py-2 border border-transparent text-sm font-medium rounded-md text-white hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
              >
                <LogOut className="h-8 w-8 text-white" />
              </button>
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
          {currentView && (() => {
            const navItem = navigationItems.find(item => item.id === currentView);
            if (!navItem) return null;
            const Component = navItem.component;
            return <Component user={user} onClose={handleLogoClick} />;
          })()}
        </main>
      </div>
    </div>
  );
}