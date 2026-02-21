import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

export default function AuthPage() {
  const [isRegister, setRegister] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const { login, register } = useAuthStore();
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    if (isRegister) await register(form);
    else await login(form);
    navigate('/');
  };

  return (
    <form onSubmit={submit} className="mx-auto max-w-md space-y-3 rounded-xl border border-zinc-800 p-6">
      {isRegister && <input className="w-full rounded bg-zinc-800 p-2" placeholder="Name" onChange={(e) => setForm({ ...form, name: e.target.value })} />}
      <input className="w-full rounded bg-zinc-800 p-2" placeholder="Email" onChange={(e) => setForm({ ...form, email: e.target.value })} />
      <input className="w-full rounded bg-zinc-800 p-2" placeholder="Password" type="password" onChange={(e) => setForm({ ...form, password: e.target.value })} />
      <button className="w-full rounded bg-amber-500 p-2 text-black">{isRegister ? 'Create account' : 'Login'}</button>
      <button type="button" className="w-full text-sm" onClick={() => setRegister(!isRegister)}>
        {isRegister ? 'Have an account? Login' : 'New user? Register'}
      </button>
    </form>
  );
}
