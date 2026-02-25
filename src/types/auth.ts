export interface User {
  id: string;
  email: string;
  username: string;
  isAdmin: boolean;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}

export interface FileRecord {
  id: string;
  created_at: string;
  user_id: string;
  name: string;
  type: string;
  url: string;
  caption?: string;
}