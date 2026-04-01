import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import { getSellerProfile, updateSellerProfile } from '../api/seller';

const Settings: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [formData, setFormData] = useState({
    payout_method: 'Easypaisa',
    payout_number: '',
    store_name: '',
    full_name: '',
  });
  
  const [email, setEmail] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const data = await getSellerProfile();
        setEmail(data.profile.email || '');
        setFormData({
          payout_method: data.profile.payout_method || 'Easypaisa',
          payout_number: data.profile.payout_number || '',
          store_name: data.profile.store_name || '',
          full_name: data.profile.full_name || '',
        });
      } catch (err: unknown) {
        const errorMessage = (err as { response?: { data?: { message?: string } } }).response?.data?.message || 'Failed to fetch settings';
        setError(errorMessage);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setUpdating(true);
    setError('');
    setSuccess('');
    try {
      await updateSellerProfile(formData);
      setSuccess('Settings updated successfully');
    } catch (err: unknown) {
      const errorMessage = (err as { response?: { data?: { message?: string } } }).response?.data?.message || 'Failed to update settings';
      setError(errorMessage);
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex justify-center items-center h-[calc(100vh-64px)]">
          <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-gray-50 flex flex-col font-sans">
      <Navbar />
      <main className="flex-grow max-w-2xl mx-auto px-4 w-full py-12">
        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 sm:p-12 transition-all duration-300 hover:shadow-2xl">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-black text-gray-900 tracking-tight">Store Settings</h2>
            <p className="mt-2 text-gray-500 font-medium">Manage your personal and payout information</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Store Information */}
            <div className="space-y-5">
              <h3 className="text-sm font-black text-indigo-600 uppercase tracking-widest border-b border-gray-100 pb-2">Profile & Store</h3>
              
              <div>
                <label htmlFor="email" className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  disabled
                  placeholder="Your attached email"
                  title="Your attached email"
                  className="block w-full px-4 py-3.5 rounded-2xl border-gray-100 bg-gray-100 text-gray-500 cursor-not-allowed border"
                />
                <p className="mt-1 text-xs text-gray-400 font-medium">Your email is used for login and cannot be altered here.</p>
              </div>

              <div>
                <label htmlFor="full-name" className="block text-sm font-bold text-gray-700 mb-2">Full Name</label>
                <input
                  id="full-name"
                  type="text"
                  value={formData.full_name}
                  onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                  className="block w-full px-4 py-3.5 rounded-2xl border-gray-100 bg-gray-50 border focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all duration-200"
                  placeholder="John Doe"
                  required
                />
              </div>

              <div>
                <label htmlFor="store-name" className="block text-sm font-bold text-gray-700 mb-2">Store Name</label>
                <input
                  id="store-name"
                  type="text"
                  value={formData.store_name}
                  onChange={(e) => setFormData({ ...formData, store_name: e.target.value })}
                  className="block w-full px-4 py-3.5 rounded-2xl border-gray-100 bg-gray-50 border focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all duration-200"
                  placeholder="My Awesome Store"
                  required
                />
              </div>
            </div>

            {/* Payout Information */}
            <div className="space-y-5 pt-4">
              <h3 className="text-sm font-black text-indigo-600 uppercase tracking-widest border-b border-gray-100 pb-2">Payout Method</h3>
              
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Select Provider</label>
                <div className="grid grid-cols-2 gap-4">
                  {['Easypaisa', 'JazzCash'].map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setFormData({ ...formData, payout_method: method })}
                      className={`flex items-center justify-center px-4 py-4 rounded-2xl text-sm font-bold border-2 transition-all duration-200 ${
                        formData.payout_method === method
                          ? 'border-indigo-600 bg-indigo-50 text-indigo-700 shadow-sm'
                          : 'border-gray-100 bg-white text-gray-400 hover:border-gray-200 hover:bg-gray-50'
                      }`}
                    >
                      {method}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="payout-number" className="block text-sm font-bold text-gray-700 mb-2">
                  {formData.payout_method} Mobile Number
                </label>
                <input
                  id="payout-number"
                  type="text"
                  value={formData.payout_number}
                  onChange={(e) => setFormData({ ...formData, payout_number: e.target.value })}
                  className="block w-full px-4 py-3.5 rounded-2xl border-gray-100 bg-gray-50 border focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all duration-200"
                  placeholder="03001234567"
                  required
                />
              </div>
            </div>

            {/* Alerts */}
            {error && (
              <div className="bg-red-50 text-red-600 px-5 py-4 rounded-2xl text-sm font-semibold border border-red-100 flex items-center gap-3">
                <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
                {error}
              </div>
            )}
            
            {success && (
              <div className="bg-emerald-50 text-emerald-700 px-5 py-4 rounded-2xl text-sm font-semibold border border-emerald-100 flex items-center gap-3">
                <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                {success}
              </div>
            )}

            <button
              type="submit"
              disabled={updating}
              className="w-full flex justify-center items-center py-4 px-4 border border-transparent rounded-2xl shadow-lg shadow-indigo-200 text-sm font-bold text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 transition-all duration-200 transform hover:-translate-y-0.5"
            >
              {updating ? (
                <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
              ) : (
                'Save Settings'
              )}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
};

export default Settings;
