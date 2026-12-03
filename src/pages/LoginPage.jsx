import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const [email, setEmail] = useState('clienta@freshmart.com');
  const [password, setPassword] = useState('Client@123');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      navigate('/client');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#102D28] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl border border-[#E8E7DE] shadow-xl p-8">
        <div className="text-center mb-6">
          <span className="inline-block px-3 py-1 rounded-full bg-[#E8EFE9] text-[#173B35] text-xs font-semibold mb-2">
            eVijay Ads
          </span>
          <h2 className="text-xl font-semibold text-[#25332F]">Advertiser Portal</h2>
          <p className="text-[13px] text-[#78827C] mt-1">Sign in to view your campaigns, vehicles &amp; invoices</p>
        </div>
        {error && <div className="mb-4 p-3 rounded-lg bg-[#BC5D58]/10 border border-[#BC5D58]/25 text-[13px] text-[#BC5D58]">{error}</div>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-3 py-2.5 border border-[#E8E7DE] rounded-lg text-[13px] focus:outline-none focus:ring-2 focus:ring-[#24564A]" placeholder="Email" />
          <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="w-full px-3 py-2.5 border border-[#E8E7DE] rounded-lg text-[13px] focus:outline-none focus:ring-2 focus:ring-[#24564A]" placeholder="Password" />
          <button type="submit" disabled={loading} className="w-full py-2.5 bg-[#24564A] hover:bg-[#173B35] text-white font-semibold rounded-lg text-[13px] transition-colors">
            {loading ? 'Signing In...' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  );
}
