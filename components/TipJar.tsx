'use client';
import { useState } from 'react';
import { useB402Payment } from '@/hooks/useB402Payment';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { CheckIcon } from '@heroicons/react/24/solid';

export function TipJar({ streamerAddress }: { streamerAddress: string }) {
  const [amount, setAmount] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const { pay } = useB402Payment();

  const handleTip = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await pay({ amount, recipientAddress: streamerAddress });
      setSuccess(true);
      setAmount('');
      setMessage('');
    } catch (error) {
      console.error('Tip failed:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-surface rounded-lg shadow-card">
      <div className="mb-6">
        <ConnectButton />
      </div>
      
      <form onSubmit={handleTip} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-2">
            Tip Amount (USD)
          </label>
          <input
            type="number"
            min="0.1"
            step="0.1"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full px-4 py-2 bg-background rounded-md border border-gray-600 focus:border-primary focus:ring-1 focus:ring-primary"
            placeholder="0.00"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">
            Message (optional)
          </label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full px-4 py-2 bg-background rounded-md border border-gray-600 focus:border-primary focus:ring-1 focus:ring-primary"
            rows={3}
            placeholder="Send a message with your tip..."
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 px-4 bg-primary hover:bg-accent text-black font-medium rounded-md transition-colors disabled:opacity-50"
        >
          {loading ? 'Processing...' : 'Send Tip'}
        </button>
      </form>

      {success && (
        <div className="mt-4 p-4 bg-success/10 border border-success rounded-md flex items-center gap-2">
          <CheckIcon className="w-5 h-5 text-success" />
          <span>Tip sent successfully!</span>
        </div>
      )}
    </div>
  );
}
