
import React, { createContext, useState, useContext, useEffect, ReactNode } from 'react';
import { User } from '../types';

// Mock function to "decode" a JWT.
const mockJwtDecode = (token: string): { name: string; email: string; } => {
  const randomId = token.substring(10, 20).split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  return {
    name: 'Google User',
    email: `user${randomId}@google.com`,
  };
};

interface AuthContextType {
  currentUser: User | null;
  signup: (details: Omit<User, 'id' | 'joinedDate'> & { password: string }) => Promise<void>;
  signupWithGoogle: (token: string) => Promise<void>;
  login: (credentials: Pick<User, 'email'> & { password: string }, isAdmin?: boolean) => Promise<void>;
  logout: () => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    try {
      const storedUser = localStorage.getItem('smartsoft-user');
      if (storedUser) {
        setCurrentUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error("Failed to parse user from localStorage", error);
      localStorage.removeItem('smartsoft-user');
    } finally {
      setLoading(false);
    }
  }, []);

  // Helper to get all users from DB
  const getUsersDB = (): User[] => {
      return JSON.parse(localStorage.getItem('smartsoft-users-db') || '[]');
  };

  const setUsersDB = (users: User[]) => {
      localStorage.setItem('smartsoft-users-db', JSON.stringify(users));
      // Dispatch storage event to sync DataContext if needed
      window.dispatchEvent(new Event('storage')); 
  };

  const signup = async (details: Omit<User, 'id' | 'joinedDate'> & { password: string }): Promise<void> => {
    const { name, email, password, role, phone, interests, companyName } = details;
    const users = getUsersDB();
    
    if (users.some((user: any) => user.email === email)) {
      throw new Error('User with this email already exists.');
    }
    
    const newUser: User = { 
        id: Date.now().toString(), 
        name, 
        email, 
        role,
        joinedDate: new Date().toISOString(),
        ...(phone && { phone }),
        ...(interests && { interests }),
        ...(companyName && { companyName }),
        password // In a real app, this would be hashed
    };
    
    users.push(newUser);
    setUsersDB(users);
    
    // Auto login
    localStorage.setItem('smartsoft-user', JSON.stringify(newUser));
    setCurrentUser(newUser);
  };

  const signupWithGoogle = async (token: string): Promise<void> => {
    const decodedToken = mockJwtDecode(token);
    const users = getUsersDB();
    const existingUser = users.find((user: any) => user.email === decodedToken.email);

    if (existingUser) {
      localStorage.setItem('smartsoft-user', JSON.stringify(existingUser));
      setCurrentUser(existingUser);
    } else {
      const newUser: User = {
        id: Date.now().toString(),
        name: decodedToken.name,
        email: decodedToken.email,
        role: 'Student',
        joinedDate: new Date().toISOString(),
      };
      
      users.push(newUser);
      setUsersDB(users);
      
      localStorage.setItem('smartsoft-user', JSON.stringify(newUser));
      setCurrentUser(newUser);
    }
  };

  const login = async (credentials: Pick<User, 'email'> & { password: string }, isAdmin: boolean = false): Promise<void> => {
    const { email, password } = credentials;
    
    if (isAdmin) {
        // Master Admin Check (Bypass DB for master admin)
        // Updated credentials as per request
        if (email === 'admin@smartsofttechnologies.com' && password === '123456') {
             const adminUser: User = {
                 id: 'admin-001',
                 name: 'Super Admin',
                 email: 'admin@smartsofttechnologies.com',
                 role: 'Admin',
                 joinedDate: new Date().toISOString()
             };
             localStorage.setItem('smartsoft-user', JSON.stringify(adminUser));
             setCurrentUser(adminUser);
             return;
        }

        // DB Admin Check
        const users = getUsersDB();
        const foundUser = users.find((user: any) => user.email === email && user.password === password);
        
        if (foundUser && foundUser.role === 'Admin') {
             localStorage.setItem('smartsoft-user', JSON.stringify(foundUser));
             setCurrentUser(foundUser);
             return;
        }

        throw new Error('Invalid admin credentials or unauthorized access.');
    }

    // Standard User Login (Student/Client)
    // Note: A DB admin can still login here without checking the box, but they will just be logged in.
    // The checkbox is mandatory for the Super Admin (hardcoded) and enforces Admin role check.
    const users = getUsersDB();
    const foundUser = users.find((user: any) => user.email === email && user.password === password);
    
    if (foundUser) {
      localStorage.setItem('smartsoft-user', JSON.stringify(foundUser));
      setCurrentUser(foundUser);
    } else {
      throw new Error('Invalid email or password.');
    }
  };

  const logout = () => {
    localStorage.removeItem('smartsoft-user');
    setCurrentUser(null);
  };

  const value = { currentUser, signup, signupWithGoogle, login, logout, loading };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
