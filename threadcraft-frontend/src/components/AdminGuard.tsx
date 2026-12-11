import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function AdminGuard({ children }: { children: React.ReactNode }) {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-bg">
        <p className="text-text-dim font-mono">Verifying access.....</p>
        
      </div>
    );
  }

  if (!user) {
    return <Navigate to ="/admin/login" replace />
  }

  if (user?.role !== 'OWNER' &&  user.role !== 'STAFF') {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}