'use client';

import { useState } from 'react';
import { generateWallet, importWallet, getBalance } from '@/lib/walletCore';
import WalletDisplay from '@/components/WalletDisplay';
import CreateWallet from '@/components/CreateWallet';
import ImportWallet from '@/components/ImportWallet';

export default function Home() {
  const [wallet, setWallet] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('create');

  const handleCreateWallet = async (blockchain: string) => {
    setLoading(true);
    setError('');
    try {
      const newWallet = await generateWallet(blockchain);
      setWallet(newWallet);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create wallet');
    } finally {
      setLoading(false);
    }
  };

  const handleImportWallet = async (mnemonic: string, blockchain: string) => {
    setLoading(true);
    setError('');
    try {
      const importedWallet = await importWallet(mnemonic, blockchain);
      setWallet(importedWallet);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to import wallet');
    } finally {
      setLoading(false);
    }
  };

  const handleGetBalance = async () => {
    if (!wallet) return;
    setLoading(true);
    try {
      const balance = await getBalance(wallet.address, wallet.blockchain);
      setWallet({ ...wallet, balance });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch balance');
    } finally {
      setLoading(false);
    }
  };

  const handleClearWallet = () => {
    setWallet(null);
    setError('');
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white mb-4">
            SmartChain Wallet
          </h1>
          <p className="text-xl text-slate-300">
            Trust Wallet Core Demo - Create and manage crypto wallets
          </p>
        </div>

        {/* Main Content */}
        <div className="max-w-4xl mx-auto">
          {!wallet ? (
            <div className="bg-slate-800 rounded-lg shadow-2xl border border-slate-700 overflow-hidden">
              {/* Tabs */}
              <div className="flex border-b border-slate-700">
                <button
                  onClick={() => setActiveTab('create')}
                  className={`flex-1 px-6 py-4 font-semibold transition-colors ${
                    activeTab === 'create'
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                  }`}
                >
                  Create Wallet
                </button>
                <button
                  onClick={() => setActiveTab('import')}
                  className={`flex-1 px-6 py-4 font-semibold transition-colors ${
                    activeTab === 'import'
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                  }`}
                >
                  Import Wallet
                </button>
              </div>

              {/* Content */}
              <div className="p-8">
                {error && (
                  <div className="mb-6 p-4 bg-red-900 border border-red-700 rounded-lg text-red-200">
                    {error}
                  </div>
                )}

                {activeTab === 'create' && (
                  <CreateWallet
                    onCreate={handleCreateWallet}
                    loading={loading}
                  />
                )}

                {activeTab === 'import' && (
                  <ImportWallet
                    onImport={handleImportWallet}
                    loading={loading}
                  />
                )}
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <WalletDisplay
                wallet={wallet}
                onRefreshBalance={handleGetBalance}
                onClear={handleClearWallet}
                loading={loading}
              />
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="text-center mt-16 text-slate-400">
          <p className="text-sm">
            Powered by Trust Wallet Core • Multi-blockchain support
          </p>
          <p className="text-xs mt-2">
            🔒 All operations are performed client-side
          </p>
        </div>
      </div>
    </main>
  );
}
