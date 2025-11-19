import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { register } from '../api';
import useAuthStore from '../store/authStore';

function RegisterPage() {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'customer' });
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const setAuth = useAuthStore((state) => state.setAuth);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = await register(form);
      setAuth(data);
      navigate('/restaurants');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card">
      <h2>Create account</h2>
      <input
        placeholder="Name"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />
      <input
        placeholder="Email"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />
      <input
        placeholder="Password"
        type="password"
        value={form.password}
        onChange={(e) => setForm({ ...form, password: e.target.value })}
      />
      <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
        <option value="customer">Customer</option>
        <option value="restaurant_owner">Restaurant owner</option>
        <option value="delivery_agent">Delivery agent</option>
      </select>
      <button type="submit">Sign up</button>
      {error && <p>{error}</p>}
    </form>
  );
}

export default RegisterPage;

