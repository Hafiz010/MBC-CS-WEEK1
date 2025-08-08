'use client';

import { useState } from 'react';

export default function HomePage() {
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!message.trim()) {
      setStatus('❌ Mohon isi kritik dan saran Anda terlebih dahulu.');
      return;
    }

    setIsLoading(true);
    setStatus('');

    try {
      const res = await fetch('/api/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ message: message.trim() }),
      });

      const data = await res.json();

      if (res.ok) {
        setStatus('✅ Pesan telah berhasil dikirim dan disimpan di Redis!');
        setMessage('');
      } else {
        setStatus(`❌ Gagal mengirim: ${data.error || 'Unknown error'}`);
      }
    } catch (err: any) {
      setStatus(`❌ Gagal mengirim: ${err.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setStatus('');
    setMessage('');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
        <h1 className="text-2xl font-bold text-center mb-6 text-gray-800">
          Kritik & Saran
        </h1>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block mb-2 font-medium text-gray-700">
              Berikan kritik dan saran Anda:
            </label>
            <textarea
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (status) setStatus('');
              }}
              rows={5}
              placeholder="Tulis kritik dan saran Anda di sini..."
              className="w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              disabled={isLoading}
              required
            />
          </div>
          
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-blue-600 text-white py-3 rounded-md hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium"
          >
            {isLoading ? (
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Mengirim...
              </div>
            ) : (
              'Kirim'
            )}
          </button>
        </form>

        {status && (
          <div className="mt-4 p-3 rounded-md text-sm">
            <p className={status.includes('✅') ? 'text-green-700 bg-green-50' : 'text-red-700 bg-red-50'}>
              {status}
            </p>
            {status.includes('✅') && (
              <button
                onClick={handleReset}
                className="mt-2 text-blue-600 hover:text-blue-800 text-sm underline"
              >
                Kirim feedback lain
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
