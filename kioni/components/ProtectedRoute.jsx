import { useRouter } from 'next/router';
import { useAuth } from '../context/AuthContext';
import { useEffect } from 'react';

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/auth/login');
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-kioni-indigo flex items-center justify-center">
        <p className="text-kioni-cyan text-lg">Loading...</p>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return children;
}
