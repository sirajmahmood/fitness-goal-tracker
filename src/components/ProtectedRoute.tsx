import { Navigate } from 'react-router-dom';
import { User } from '../types';

interface Props {
  user: User | null;
  children: React.ReactNode;
}

export default function ProtectedRoute({ user, children }: Props) {
  if (!user) return <Navigate to="/auth" replace />;
  return <>{children}</>;
}
