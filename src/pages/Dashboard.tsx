
import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import { getDashboardSummary, getSellerProducts } from '../api/seller';

interface Product {
  id: string;
  title: string;
  price_pkr: number;
  total_sales: number;
  thumbnail_url: string;
  is_published: boolean;
  created_at: string;
}

interface SummaryData {
  total_orders: number;
  gross_revenue_pkr: number;
  net_earnings_pkr: number;
}

const Dashboard: React.FC = () => {
  const [summary, setSummary] = useState<SummaryData | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [, setError] = useState('');

  useEffect(() => {
    const fetchDashboardContent = async () => {
      try {
        const [summaryData, productsData] = await Promise.all([
          getDashboardSummary(),
          getSellerProducts()
        ]);
        setSummary(summaryData.summary);
        setProducts(productsData.products);
      } catch (err: unknown) {
        console.error('Error fetching dashboard content:', err);
        const errorMessage = (err as any).response?.data?.message || 'Failed to load content';
        setError(errorMessage);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardContent();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex items-center justify-center h-[calc(100vh-64px)]">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <Navbar />
      
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12 w-full">
        {/* Statistics Section */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 transition-all hover:shadow-lg transform hover:-translate-y-1">
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest">Total Sales</h3>
            <p className="mt-4 text-5xl font-black text-indigo-900 tracking-tight">{summary?.total_orders || 0}</p>
          </div>
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 transition-all hover:shadow-lg transform hover:-translate-y-1">
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest">Gross Revenue</h3>
            <p className="mt-4 text-5xl font-black text-indigo-900 tracking-tight">
              Rs. {(summary?.gross_revenue_pkr || 0).toLocaleString()}
            </p>
          </div>
          <div className="bg-emerald-600 p-8 rounded-3xl shadow-xl border border-emerald-500 transition-all hover:shadow-2xl transform hover:-translate-y-1">
            <h3 className="text-sm font-bold text-emerald-100 uppercase tracking-widest">Net Earnings</h3>
            <p className="mt-4 text-5xl font-black text-white tracking-tight">
              Rs. {(summary?.net_earnings_pkr || 0).toLocaleString()}
            </p>
          </div>
        </section>

        {/* Product List Section */}
        <section className="bg-white rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden px-8 py-10">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-3xl font-black text-gray-900 tracking-tight">Your Products</h3>
            <span className="bg-gray-100 text-gray-500 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest">
              {products.length} Items Total
            </span>
          </div>
          
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-100">
              <thead className="bg-transparent">
                <tr>
                  <th scope="col" className="px-6 py-4 text-left text-xs font-bold text-gray-400 uppercase tracking-widest">Product</th>
                  <th scope="col" className="px-6 py-4 text-right text-xs font-bold text-gray-400 uppercase tracking-widest">Price</th>
                  <th scope="col" className="px-6 py-4 text-right text-xs font-bold text-gray-400 uppercase tracking-widest">Sales</th>
                  <th scope="col" className="px-6 py-4 text-right text-xs font-bold text-gray-400 uppercase tracking-widest">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {products.length > 0 ? (
                  products.map((product) => (
                    <tr key={product.id} className="hover:bg-gray-50 transition-colors group">
                      <td className="px-6 py-6 whitespace-nowrap">
                        <div className="flex items-center">
                          {product.thumbnail_url ? (
                            <img src={product.thumbnail_url} alt="" className="h-14 w-14 rounded-2xl object-cover shadow-sm group-hover:scale-105 transition-transform" />
                          ) : (
                            <div className="h-14 w-14 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-200">
                              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                              </svg>
                            </div>
                          )}
                          <div className="ml-5">
                            <p className="text-lg font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">{product.title}</p>
                            <p className="text-xs text-gray-400 font-medium">Added {new Date(product.created_at).toLocaleDateString()}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-6 whitespace-nowrap text-right">
                        <span className="text-lg font-bold text-gray-900">Rs. {Number(product.price_pkr).toLocaleString()}</span>
                      </td>
                      <td className="px-6 py-6 whitespace-nowrap text-right">
                        <span className="text-lg font-bold text-gray-900">{product.total_sales}</span>
                      </td>
                      <td className="px-6 py-6 whitespace-nowrap text-right">
                        <span className={`inline-flex px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest ${
                          product.is_published ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'
                        }`}>
                          {product.is_published ? 'Active' : 'Draft'}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="px-6 py-20 text-center">
                      <p className="text-gray-400 font-medium">Start by adding your first product.</p>
                      <button className="mt-6 text-indigo-600 font-black uppercase text-sm tracking-widest hover:text-indigo-800">Add Product →</button>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Dashboard;
