"use client";

import React, { useEffect, useState } from 'react';
import WalletConnect from '@/components/WalletConnect';
import SearchFilter from '@/components/SearchFilter';
import ModelCard from '@/components/ModelCard';
import UploadModelForm from '@/components/UploadModelForm';
import { 
  Container, 
  Grid, 
  Card, 
  CardHeader, 
  CardTitle, 
  CardContent, 
  Button,
  ErrorBoundary 
} from '@/components/ui';
import { authFetch } from '@/lib/apiClient';

export default function Home() {
  const [address, setAddress] = useState<string | null>(null);
  const [models, setModels] = useState<any[]>([]);
  const [filteredModels, setFilteredModels] = useState<any[]>([]);
  const [query, setQuery] = useState('');
  const [showUpload, setShowUpload] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    authFetch('/api/models')
      .then(r => r.json())
      .then(data => {
        const modelList = Array.isArray(data) ? data : [];
        setModels(modelList);
        setFilteredModels(modelList);
      })
      .catch(() => {
        setModels([]);
        setFilteredModels([]);
      })
      .finally(() => setLoading(false));
  }, []);

  const handleSearch = (searchQuery: string) => {
    setQuery(searchQuery);
    if (!searchQuery) {
      setFilteredModels(models);
    } else {
      const filtered = models.filter(m =>
        `${m.name} ${m.description}`.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredModels(filtered);
    }
  };

  const handleFilter = (filters: any) => {
    let filtered = [...models];
    
    // Apply search query
    if (query) {
      filtered = filtered.filter(m =>
        `${m.name} ${m.description}`.toLowerCase().includes(query.toLowerCase())
      );
    }
    
    // Apply category filter
    if (filters.categories && filters.categories.length > 0) {
      filtered = filtered.filter(m => 
        filters.categories.includes(m.category)
      );
    }
    
    // Apply sorting
    switch (filters.sortBy) {
      case 'price-low':
        filtered.sort((a, b) => (a.price || 0) - (b.price || 0));
        break;
      case 'price-high':
        filtered.sort((a, b) => (b.price || 0) - (a.price || 0));
        break;
      case 'rating':
        filtered.sort((a, b) => (b.averageRating || 0) - (a.averageRating || 0));
        break;
      case 'recent':
        filtered.sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime());
        break;
      default: // popularity
        filtered.sort((a, b) => (b.totalUsage || 0) - (a.totalUsage || 0));
    }
    
    setFilteredModels(filtered);
  };

  return (
    <ErrorBoundary>
      <div className="from-primary-50 to-accent-50 min-h-screen bg-gradient-to-br">
        <Container className="py-16">
          {/* Hero Section */}
          <div className="mb-16 text-center">
            <h1 className="text-foreground mb-6 text-5xl font-bold">
              🧠 NeuroMarket
            </h1>
            <p className="text-muted-foreground mx-auto mb-8 max-w-3xl text-xl">
              The world&apos;s first decentralized AI marketplace. Discover, use,
              and monetize cutting-edge AI models on the blockchain.
            </p>
            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <Button size="lg">Explore Models</Button>
              <Button 
                variant="outline" 
                size="lg" 
                onClick={() => setShowUpload(s => !s)}
              >
                {showUpload ? 'Close Upload' : 'Upload Model'}
              </Button>
            </div>
          </div>

          {/* Features Grid */}
          <Grid cols={3} className="mb-16">
            <Card>
              <CardContent className="text-center">
                <div className="mb-4 text-3xl">🚀</div>
                <h3 className="mb-2 text-xl font-semibold">Deploy Instantly</h3>
                <p className="text-muted-foreground">
                  Deploy your AI models to our serverless infrastructure with zero
                  configuration.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="text-center">
                <div className="mb-4 text-3xl">💰</div>
                <h3 className="mb-2 text-xl font-semibold">Monetize Models</h3>
                <p className="text-muted-foreground">
                  Earn cryptocurrency by sharing your AI models with the global
                  community.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="text-center">
                <div className="mb-4 text-3xl">🔒</div>
                <h3 className="mb-2 text-xl font-semibold">
                  Secure & Decentralized
                </h3>
                <p className="text-muted-foreground">
                  Built on blockchain technology for transparent and secure
                  transactions.
                </p>
              </CardContent>
            </Card>
          </Grid>

          {/* Stats Section */}
          <Card className="mb-12">
            <CardHeader>
              <CardTitle className="text-center">Platform Statistics</CardTitle>
            </CardHeader>
            <CardContent>
              <Grid cols={4} className="text-center">
                <div>
                  <div className="text-primary-600 text-3xl font-bold">{models.length}</div>
                  <div className="text-muted-foreground">AI Models</div>
                </div>
                <div>
                  <div className="text-success-600 text-3xl font-bold">0</div>
                  <div className="text-muted-foreground">Developers</div>
                </div>
                <div>
                  <div className="text-accent-600 text-3xl font-bold">0</div>
                  <div className="text-muted-foreground">Inferences</div>
                </div>
                <div>
                  <div className="text-warning-600 text-3xl font-bold">$0</div>
                  <div className="text-muted-foreground">Total Volume</div>
                </div>
              </Grid>
            </CardContent>
          </Card>

          {/* Demo Interaction */}
          <div className="space-y-8">
            <div>
              <h2 className="mb-6 text-2xl font-semibold">Demo Platform</h2>
              
              {/* Wallet Connection */}
              <div className="mb-6">
                <WalletConnect 
                  onConnect={addr => setAddress(addr)} 
                  compact={!!address}
                />
              </div>

              {/* Search and Filters */}
              <div className="mb-6">
                <SearchFilter 
                  onSearch={handleSearch}
                  onFilter={handleFilter}
                />
              </div>

              {/* Upload Form */}
              {showUpload && (
                <div className="mb-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Upload AI Model</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <UploadModelForm 
                        address={address} 
                        onCreated={m => {
                          setModels(s => [m, ...s]);
                          setFilteredModels(s => [m, ...s]);
                        }} 
                      />
                    </CardContent>
                  </Card>
                </div>
              )}

              {/* Models Grid */}
              <div>
                <h3 className="mb-4 text-lg font-semibold">
                  AI Models {filteredModels.length > 0 && `(${filteredModels.length})`}
                </h3>
                
                {loading ? (
                  <div className="flex items-center justify-center py-12">
                    <div className="text-center">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
                      <p className="text-muted-foreground">Loading models...</p>
                    </div>
                  </div>
                ) : filteredModels.length === 0 ? (
                  <Card>
                    <CardContent className="text-center py-12">
                      <div className="text-4xl mb-4">🤖</div>
                      <h3 className="text-lg font-semibold mb-2">No models found</h3>
                      <p className="text-muted-foreground mb-4">
                        {query ? 'Try adjusting your search or filters' : 'Be the first to upload an AI model!'}
                      </p>
                      {!showUpload && (
                        <Button onClick={() => setShowUpload(true)}>
                          Upload First Model
                        </Button>
                      )}
                    </CardContent>
                  </Card>
                ) : (
                  <Grid cols={3}>
                    {filteredModels.map(model => (
                      <ModelCard 
                        key={model.id || model.ipfsHash || Math.random()} 
                        model={model}
                        onUse={(modelId) => {
                          // TODO: Implement model usage
                          console.log('Use model:', modelId);
                        }}
                        onView={(modelId) => {
                          // TODO: Implement model details view
                          console.log('View model:', modelId);
                        }}
                      />
                    ))}
                  </Grid>
                )}
              </div>
            </div>
          </div>
        </Container>
      </div>
    </ErrorBoundary>
  );
}
