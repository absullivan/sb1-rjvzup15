import React, { useState, useEffect } from 'react';
import { Auth } from './components/Auth';
import { Dashboard } from './components/Dashboard';
import { LogoutPage } from './components/LogoutPage';
import { User } from './types/auth';
import { supabase } from './lib/supabase';

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [connectionError, setConnectionError] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [showLogoutPage, setShowLogoutPage] = useState(false);

  useEffect(() => {
    const initAuth = async () => {
      try {
        const { data: { session }, error } = await supabase.auth.getSession();

        if (error) {
          console.error('Supabase connection error:', error);
          setConnectionError(`Connection issue: ${error.message}`);
        } else if (session?.user) {
          setUser({
            id: session.user.id,
            email: session.user.email!,
            username: session.user.user_metadata.username || session.user.email!.split('@')[0],
            isAdmin: session.user.email === 'absullivan@proton.me'
          });
        }
      } catch (err) {
        console.error('Failed to connect to Supabase:', err);
        setConnectionError('Unable to connect to authentication service. Please check your internet connection.');
      } finally {
        setLoading(false);
      }
    };

    initAuth();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        setUser({
          id: session.user.id,
          email: session.user.email!,
          username: session.user.user_metadata.username || session.user.email!.split('@')[0],
          isAdmin: session.user.email === 'absullivan@proton.me'
        });
      } else {
        setUser(null);
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const handleAuth = (authenticatedUser: User) => {
    setUser(authenticatedUser);
    setShowLogoutPage(false);
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setShowLogoutPage(true);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-indigo-600 border-r-transparent"></div>
          <p className="mt-4 text-gray-700">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 to-purple-100">
      {!user ? (
        showLogoutPage ? (
          <LogoutPage onAuth={handleAuth} connectionError={connectionError} />
        ) : (
          <div className="container mx-auto px-4 py-16">
            <div className="max-w-6xl mx-auto">
              <div className="flex flex-col lg:flex-row items-start justify-between gap-16">
                <div className="flex-1 text-center lg:text-left">
                  <div className="flex items-center justify-center lg:justify-start">
                    <img
                      src="/icons/noun-lomo.svg"
                      alt="App Logo"
                      className="w-16 h-16 text-gray-900"
                    />
                    <h1 className="text-4xl text-gray-900 ml-4 font-['Space_Mono'] font-bold">Calligram</h1>
                  </div>
                </div>
                <div className="flex-1 w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
                  {connectionError && (
                    <div className="mb-4 p-4 bg-yellow-100 border border-yellow-400 text-yellow-800 rounded-lg">
                      <p className="font-semibold">Connection Warning</p>
                      <p className="text-sm mt-1">{connectionError}</p>
                    </div>
                  )}
                  <Auth onAuth={handleAuth} />
                </div>
              </div>
            </div>
          </div>
        )
      ) : (
        <Dashboard user={user} onSignOut={handleSignOut} />
      )}
    </div>
  );
}

export default App;