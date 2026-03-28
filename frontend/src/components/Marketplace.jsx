import React, { useState, useEffect } from 'react';
import { ethers } from 'ethers';
import ModelCard from './ModelCard';
import { authFetch } from '../../../src/lib/apiClient';
import { useWeb3 } from '../hooks/useWeb3';
import { useContract } from '../hooks/useContract';

const Marketplace = () => {
  const [models, setModels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  
  const { account, connectWallet } = useWeb3();
  const { contract } = useContract();

  const categories = ['All', 'NLP', 'Computer Vision', 'Audio', 'Recommendation', 'Other'];

  useEffect(() => {
    fetchModels();
  }, [contract]);

  const fetchModels = async () => {
    try {
      setLoading(true);
      // Fetch from backend API with authFetch which attaches `Authorization` when available
      const response = await authFetch('/api/models');
      const modelsData = await response.json();
      
      setModels(modelsData);
    } catch (error) {
      console.error('Error fetching models:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUseModel = async (modelId, price) => {
    if (!account) {
      alert('Please connect your wallet first!');
      return;
    }

    try {
      // Check user credits
      const credits = await contract.userCredits(account);
      if (credits.lt(ethers.utils.parseEther(price.toString()))) {
        alert('Insufficient credits! Please add more credits.');
        return;
      }

      // Use model
      const tx = await contract.useModel(modelId);
      await tx.wait();
      
      alert('Model used successfully! Check your dashboard for results.');
      fetchModels(); // Refresh to update usage stats
      
    } catch (error) {
      console.error('Error using model:', error);
      alert('Failed to use model. Please try again.');
    }
  };

  const filteredModels = models.filter(model => {
    const matchesCategory = selectedCategory === 'All' || model.category === selectedCategory;
    const matchesSearch = model.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         model.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch && model.isActive;
  });

  if (loading) {
    return (
      <div className=\"flex justify-center items-center h-64\">
        <div className=\"animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500\"></div>
        <span className=\"ml-3 text-gray-600\">Loading AI models...</span>
      </div>
    );
  }

  return (
    <div className=\"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8\">
      {/* Header */}
      <div className=\"text-center mb-8\">
        <h1 className=\"text-4xl font-bold text-gray-900 mb-4\">
          🧠 AI Model Marketplace
        </h1>
        <p className=\"text-xl text-gray-600 max-w-3xl mx-auto\">
          Discover, use, and monetize cutting-edge AI models on the blockchain
        </p>
      </div>

      {/* Search and Filters */}
      <div className=\"bg-white rounded-lg shadow-md p-6 mb-8\">
        <div className=\"flex flex-col md:flex-row gap-4\">
          {/* Search */}
          <div className=\"flex-1\">
            <input
              type=\"text\"
              placeholder=\"Search models...\"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className=\"w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent\"
            />
          </div>
          
          {/* Category Filter */}
          <div className=\"md:w-48\">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className=\"w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent\"
            >
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className=\"grid grid-cols-1 md:grid-cols-4 gap-6 mb-8\">
        <div className=\"bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg p-6 text-white\">
          <h3 className=\"text-lg font-semibold mb-2\">Total Models</h3>
          <p className=\"text-3xl font-bold\">{models.length}</p>
        </div>
        <div className=\"bg-gradient-to-r from-green-500 to-teal-600 rounded-lg p-6 text-white\">
          <h3 className=\"text-lg font-semibold mb-2\">Active Models</h3>
          <p className=\"text-3xl font-bold\">{models.filter(m => m.isActive).length}</p>
        </div>
        <div className=\"bg-gradient-to-r from-orange-500 to-red-600 rounded-lg p-6 text-white\">
          <h3 className=\"text-lg font-semibold mb-2\">Categories</h3>
          <p className=\"text-3xl font-bold\">{categories.length - 1}</p>
        </div>
        <div className=\"bg-gradient-to-r from-purple-500 to-pink-600 rounded-lg p-6 text-white\">
          <h3 className=\"text-lg font-semibold mb-2\">Your Credits</h3>
          <p className=\"text-3xl font-bold\">
            {account ? '0.00' : '--'} ETH
          </p>
        </div>
      </div>

      {/* Connect Wallet CTA */}
      {!account && (
        <div className=\"bg-yellow-50 border border-yellow-200 rounded-lg p-6 mb-8\">
          <div className=\"flex items-center justify-between\">
            <div>
              <h3 className=\"text-lg font-semibold text-yellow-800 mb-2\">
                Connect Your Wallet
              </h3>
              <p className=\"text-yellow-700\">
                Connect your Web3 wallet to use AI models and manage your account
              </p>
            </div>
            <button
              onClick={connectWallet}
              className=\"bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-2 rounded-lg font-semibold transition-colors\"
            >
              Connect Wallet
            </button>
          </div>
        </div>
      )}

      {/* Models Grid */}
      {filteredModels.length === 0 ? (
        <div className=\"text-center py-12\">
          <div className=\"text-6xl mb-4\">🤖</div>
          <h3 className=\"text-xl font-semibold text-gray-700 mb-2\">
            No models found
          </h3>
          <p className=\"text-gray-500\">
            Try adjusting your search or category filter
          </p>
        </div>
      ) : (
        <div className=\"grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6\">
          {filteredModels.map(model => (
            <ModelCard
              key={model.id}
              model={model}
              onUse={() => handleUseModel(model.id, model.price)}
              canUse={!!account}
            />
          ))}
        </div>
      )}

      {/* Load More */}
      {filteredModels.length > 0 && (
        <div className=\"text-center mt-12\">
          <button className=\"bg-gray-200 hover:bg-gray-300 text-gray-700 px-8 py-3 rounded-lg font-semibold transition-colors\">
            Load More Models
          </button>
        </div>
      )}
    </div>
  );
};

export default Marketplace;