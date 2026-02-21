import { Link, Outlet } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

export default function Layout() {
  const { user, logout } = useAuthStore();
  return (
    <div className="min-h-screen">
      <header className="mx-auto flex max-w-6xl items-center justify-between p-4">
        <Link to="/" className="text-2xl font-bold text-amber-400">LuxAura</Link>
        <nav className="flex gap-4">
          <Link to="/cart">Cart</Link>
          <Link to="/admin">Admin</Link>
          {user ? <button onClick={logout}>Logout</button> : <Link to="/login">Login</Link>}
        </nav>
      </header>
      <main className="mx-auto max-w-6xl p-4"><Outlet /></main>
    </div>
  );
}
