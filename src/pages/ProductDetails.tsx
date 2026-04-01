import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProductById } from '../api/products';
import { initiateCheckout } from '../api/checkout';

interface Product {
  id: string | number;
  title: string;
  description: string;
  price: number;
  category: string;
  thumbnailUrl: string;
  sellerId: string;
}

const ProductDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  const [checkoutLoading, setCheckoutLoading] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        if (!id) return;
        const data = await getProductById(id);
        setProduct(data);
      } catch (err: any) {
        console.error('Error fetching product:', err);
        setError(err.response?.data?.message || 'Product not found.');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleBuyNow = async () => {
    if (!product) return;
    
    setCheckoutLoading(true);
    try {
      const { redirectUrl } = await initiateCheckout(product.id);
      if (redirectUrl) {
        // Redirect to Safepay hosted checkout
        window.location.href = redirectUrl;
      } else {
        setError('Checkout could not be initiated.');
      }
    } catch (err: any) {
      console.error('Checkout error:', err);
      // It might require login or some other error might happen
      if (err.response?.status === 401) {
         navigate('/login');
      } else {
         setError(err.response?.data?.message || 'Failed to initiate checkout.');
      }
    } finally {
      setCheckoutLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
        <div className="bg-white p-8 rounded-2xl shadow-xl max-w-md w-full text-center border border-gray-100">
          <p className="text-xl font-bold text-gray-900 mb-2">Oops!</p>
          <p className="text-gray-600">{error || 'Product not found.'}</p>
          <button 
            onClick={() => navigate('/')}
            className="mt-6 px-6 py-2.5 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition font-medium"
          >
            Go Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 font-sans pb-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100 flex flex-col md:flex-row">
          
          {/* Product Image Section */}
          <div className="md:w-1/2 bg-gray-100 relative">
            <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-indigo-600 uppercase tracking-widest shadow-sm">
              {product.category}
            </div>
            {product.thumbnailUrl ? (
              <img 
                src={product.thumbnailUrl} 
                alt={product.title} 
                className="w-full h-full object-cover min-h-[300px] md:min-h-[500px]"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center min-h-[300px] md:min-h-[500px] text-gray-400">
                <svg className="h-20 w-20 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span>No Preview Available</span>
              </div>
            )}
          </div>

          {/* Product Info Section */}
          <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-between">
            <div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4 leading-tight">
                {product.title}
              </h1>
              <div className="text-3xl font-bold text-indigo-600 mb-6">
                Rs. {product.price.toLocaleString()}
              </div>
              
              <div className="prose prose-indigo text-gray-600 mb-8 whitespace-pre-wrap leading-relaxed">
                {product.description}
              </div>
              
              {/* Feature list placeholder */}
              <ul className="space-y-3 mb-8">
                <li className="flex items-center text-sm text-gray-600 font-medium">
                  <span className="h-6 w-6 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mr-3">✓</span>
                  Instant Delivery via Email
                </li>
                <li className="flex items-center text-sm text-gray-600 font-medium">
                  <span className="h-6 w-6 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mr-3">✓</span>
                  Secure Checkout with Safepay
                </li>
                <li className="flex items-center text-sm text-gray-600 font-medium">
                  <span className="h-6 w-6 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mr-3">✓</span>
                  Lifetime Access
                </li>
              </ul>
            </div>

            <div>
              <button
                onClick={handleBuyNow}
                disabled={checkoutLoading}
                className={`w-full py-4 px-8 rounded-xl shadow-lg text-white font-bold text-lg focus:outline-none focus:ring-4 focus:ring-indigo-500/50 transition-all flex justify-center items-center space-x-2
                  ${checkoutLoading 
                    ? 'bg-indigo-400 cursor-not-allowed' 
                    : 'bg-gradient-to-r from-indigo-600 to-indigo-800 hover:from-indigo-700 hover:to-indigo-900 transform hover:-translate-y-1 hover:shadow-xl'
                  }
                `}
              >
                {checkoutLoading ? (
                   <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span>Securely redirecting...</span>
                   </>
                ) : (
                  <>
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                    </svg>
                    <span>Buy Now with Safepay</span>
                  </>
                )}
              </button>
              <p className="text-center text-xs text-gray-400 mt-4 font-medium uppercase tracking-wide">
                Transactions are encrypted and secured
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
