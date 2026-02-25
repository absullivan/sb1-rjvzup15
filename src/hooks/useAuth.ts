import { useState, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import { User } from '../types/auth';

interface AuthError {
  message: string;
}

export function useAuth() {
  const [error, setError] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);

  const signUp = useCallback(async (email: string, password: string, username?: string): Promise<User | null> => {
    setError('');
    setIsLoading(true);

    try {
      const { data, error: signUpError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            username: username || email.split('@')[0]
          }
        }
      });

      if (signUpError) throw signUpError;

      if (data.user) {
        return {
          id: data.user.id,
          email: data.user.email!,
          username: username || email.split('@')[0],
          isAdmin: email === 'absullivan@proton.me'
        };
      }

      return null;
    } catch (err) {
      const errorMessage = handleAuthError(err);
      setError(errorMessage);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const signIn = useCallback(async (email: string, password: string): Promise<User | null> => {
    setError('');
    setIsLoading(true);

    try {
      const { data, error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password
      });

      if (signInError) throw signInError;

      if (data.user) {
        return {
          id: data.user.id,
          email: data.user.email!,
          username: data.user.user_metadata.username || email.split('@')[0],
          isAdmin: email === 'absullivan@proton.me'
        };
      }

      return null;
    } catch (err) {
      const errorMessage = handleAuthError(err);
      setError(errorMessage);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const signOut = useCallback(async () => {
    setError('');
    setIsLoading(true);

    try {
      const { error: signOutError } = await supabase.auth.signOut();
      if (signOutError) throw signOutError;
    } catch (err) {
      const errorMessage = handleAuthError(err);
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  }, []);

  return {
    signUp,
    signIn,
    signOut,
    error,
    isLoading,
    clearError: () => setError('')
  };
}

function handleAuthError(err: unknown): string {
  if (err instanceof Error) {
    if (err.message.includes('fetch')) {
      return 'Unable to connect to authentication service. Please check your internet connection and try again.';
    }
    return err.message;
  }
  return 'Authentication failed';
}
