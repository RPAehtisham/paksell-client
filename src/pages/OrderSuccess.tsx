import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getDownloadUrl } from '../api/orders';

const OrderSuccess: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  
  // Safepay callback usually comes with sig, reference, tracker etc.
  // We can show a nice message based on existing queries if needed.
  
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSignedUrl = async () => {
      try {
        if (!id) return;
        const data = await getDownloadUrl(id);
        if (data.downloadUrl) {
          setDownloadUrl(data.downloadUrl);
        } else {
          setError('Could not generate the secure download link. Please contact support.');
        }
      } catch (err: any) {
        console.error('Error fetching download link:', err);
        setError(err.response?.data?.message || 'We could not verify your purchase. Please try again or contact support.');
      } finally {
        setLoading(false);
      }
    };

    fetchSignedUrl();
  }, [id]);

  return (
    <div className="min-h-screen bg-gray-50 font-sans flex items-center justify-center p-4">
      <div className="max-w-xl w-full bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100 p-8 sm:p-12 text-center relative pointer-events-auto">
        
        {/* Decorative Success Element */}
        <div className="mx-auto w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mb-6">
          {error ? (
             <svg className="w-12 h-12 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
             </svg>
          ) : (
            <svg className="w-12 h-12 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          )}
        </div>

        <h1 className={`text-3xl font-extrabold mb-4 ${error ? 'text-gray-900' : 'text-gray-900'}`}>
          {error ? 'Verification Issue' : 'Payment Successful!'}
        </h1>
        
        <p className="text-gray-600 mb-8 text-lg leading-relaxed">
          {error 
            ? error 
            : 'Thank you for your purchase. Your payment via Safepay has been processed and your digital product is ready for download.'}
        </p>

        {loading ? (
          <div className="flex flex-col flex-wrap justify-center items-center py-6">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-600 mb-4"></div>
            <p className="text-sm font-medium text-gray-500 animate-pulse">Generating your secure download link...</p>
          </div>
        ) : (
          !error && downloadUrl && (
            <div className="space-y-4">
              <a
                href={downloadUrl}
                download
                target="_blank"
                rel="noreferrer"
                className="w-full inline-flex justify-center items-center py-4 px-8 border border-transparent text-lg font-bold rounded-xl text-white bg-indigo-600 hover:bg-indigo-700 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all transform hover:-translate-y-1"
              >
                <svg className="w-6 h-6 mr-2 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Download Your Product
              </a>
              <p className="text-xs text-gray-400 mt-2">
                This link is secure and tied directly to your confirmed order. Note: the link might expire for security reasons.
              </p>
            </div>
          )
        )}
        
        <div className="mt-10 pt-6 border-t border-gray-100">
          <Link to="/" className="text-indigo-600 font-semibold hover:text-indigo-800 transition">
            Browse More Products
          </Link>
        </div>
        
      </div>
    </div>
  );
};

export default OrderSuccess;
