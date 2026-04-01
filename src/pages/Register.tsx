import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { register } from '../api/auth';

const Register: React.FC = () => {
  const [username, setUsername] = useState('');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const data = await register({ 
        username, 
        full_name: fullName, 
        email, 
        password 
      });
      if (data.token) {
        localStorage.setItem('token', data.token);
      }
      navigate('/login');
    } catch (err: unknown) {
      setError((err as { response?: { data?: { message?: string } } }).response?.data?.message || 'Registration failed. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex items-center justify-center p-4 font-sans">
      <div className="max-w-[460px] w-full">
        {/* Brand */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 shadow-xl shadow-indigo-200 mb-6">
            <span className="text-white text-2xl font-black">P</span>
          </div>
          <h2 className="text-4xl font-black text-gray-900 tracking-tight">Create Account</h2>
          <p className="mt-3 text-gray-500 font-medium">
            Join Paksell and start your online store today
          </p>
        </div>

        {/* Card */}
        <div className="bg-white p-8 sm:p-10 rounded-[2.5rem] shadow-xl shadow-gray-100/50 border border-gray-100/60 backdrop-blur-xl">
          {error && (
            <div className="mb-6 bg-red-50 text-red-600 px-5 py-4 rounded-2xl text-sm font-semibold border border-red-100 flex items-center gap-3">
              <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
              {error}
            </div>
          )}

          <form className="space-y-5" onSubmit={handleSubmit}>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Full Name</label>
              <input
                type="text"
                required
                className="block w-full px-5 py-3.5 rounded-2xl bg-gray-50 border border-gray-100 text-gray-900 focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all duration-200"
                placeholder="John Doe"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Store Username</label>
              <input
                type="text"
                required
                className="block w-full px-5 py-3.5 rounded-2xl bg-gray-50 border border-gray-100 text-gray-900 focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all duration-200"
                placeholder="johndoe_store"
                value={username}
                onChange={(e) => setUsername(e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, ''))}
              />
              <p className="mt-1.5 text-xs text-gray-400 font-medium ml-1">Acts as your store URL: /store/{username || 'username'}</p>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
              <input
                type="email"
                required
                className="block w-full px-5 py-3.5 rounded-2xl bg-gray-50 border border-gray-100 text-gray-900 focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all duration-200"
                placeholder="you@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Password</label>
              <input
                type="password"
                required
                minLength={8}
                className="block w-full px-5 py-3.5 rounded-2xl bg-gray-50 border border-gray-100 text-gray-900 focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all duration-200"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex justify-center items-center py-4 px-4 rounded-2xl shadow-lg shadow-indigo-200 text-sm font-bold text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 transition-all duration-200 transform hover:-translate-y-0.5 mt-8"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                'Create Account'
              )}
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-gray-500 font-medium">
            Already have an account?{' '}
            <Link to="/login" className="font-bold text-indigo-600 hover:text-indigo-500 transition-colors">
              Sign In
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
