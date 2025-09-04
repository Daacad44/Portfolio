import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { AdminLogin } from '@/components/admin-login';
import { AdminPanel } from '@/components/admin-panel';

export default function AdminPage() {
  const { user, isLoading } = useAuth();
  const [showLogin, setShowLogin] = useState(!user);

  const handleLoginSuccess = (user: { id: string; username: string }) => {
    setShowLogin(false);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user || showLogin) {
    return <AdminLogin onSuccess={handleLoginSuccess} />;
  }

  return <AdminPanel />;
}