
import React, { useState, useEffect, useContext, createContext } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { auth } from './services/firebase';
import type { Creator } from './types';

import Header from './components/Header';
import Home from './components/pages/Home';
import Explore from './components/pages/Explore';
import Profile from './components/pages/Profile';
import ChatList from './components/pages/ChatList';
import Chat from './components/pages/Chat';
import Login from './components/pages/Login';

interface AuthContextType {
  user: Creator | null;
  loading: boolean;
}

// FIX: Create an AuthContext to provide user data throughout the application.
const AuthContext = createContext<AuthContextType>({ user: null, loading: true });

// FIX: Export a useAuth hook for components to easily access the auth context. This resolves errors in multiple components.
export const useAuth = () => useContext(AuthContext);

const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<Creator | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      setUser(user);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const value = { user, loading };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

const PrivateRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const { user, loading } = useAuth();
    if (loading) {
        return <div className="flex justify-center items-center min-h-screen">Loading...</div>;
    }
    return user ? <>{children}</> : <Navigate to="/login" />;
};

const App: React.FC = () => {
  return (
    <AuthProvider>
        <Router>
            <MainLayout />
        </Router>
    </AuthProvider>
  );
};

const MainLayout: React.FC = () => {
    const { user, loading } = useAuth();

    if (loading) {
        return <div className="bg-gray-900 text-white min-h-screen flex items-center justify-center">Loading...</div>;
    }

    return (
        <div className="bg-gray-900 text-white min-h-screen">
            {user && <Header />}
            <main className={user ? "pt-16" : ""}>
                <Routes>
                    <Route path="/login" element={<Login />} />
                    <Route path="/" element={<PrivateRoute><Home /></PrivateRoute>} />
                    <Route path="/explore" element={<PrivateRoute><Explore /></PrivateRoute>} />
                    <Route path="/profile/:creatorId" element={<PrivateRoute><Profile /></PrivateRoute>} />
                    <Route path="/chats" element={<PrivateRoute><ChatList /></PrivateRoute>} />
                    <Route path="/chat/:chatId" element={<PrivateRoute><Chat /></PrivateRoute>} />
                    <Route path="*" element={<Navigate to={user ? "/" : "/login"} />} />
                </Routes>
            </main>
        </div>
    );
}

export default App;
