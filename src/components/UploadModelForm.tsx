"use client";

import React, { useState } from 'react';
import { authFetch } from '@/lib/apiClient';

export default function UploadModelForm({
  address,
  onCreated,
}: {
  address?: string | null;
  onCreated?: (model: any) => void;
}) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('0.01');
  const [currency, setCurrency] = useState<'ETH' | 'MATIC'>('ETH');
  const [category, setCategory] = useState('other');
  const [format, setFormat] = useState<'ONNX' | 'PyTorch' | 'TensorFlow'>('ONNX');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    const now = new Date().toISOString();
    const model = {
      id: `model-${Date.now()}`,
      name,
      description,
      category,
      creator: address || '',
      ipfsHash: `QmMock${Date.now().toString(36)}`,
      price: Number(price),
      currency,
      totalUsage: 0,
      totalRevenue: 0,
      averageRating: 0,
      ratingCount: 0,
      performanceScore: 0,
      modelSize: 0,
      format,
      inputSchema: {},
      outputSchema: {},
      requirements: { memory: 0, computeTime: 0, gpuRequired: false },
      tags: [],
      version: '1.0.0',
      license: 'MIT',
      isActive: true,
      isPublic: true,
      createdAt: now,
      updatedAt: now,
      dailyUsage: {},
      weeklyRevenue: {},
    };

    try {
      const headers: Record<string,string> = { 'Content-Type': 'application/json' };
      // authFetch will add Authorization header when a token exists
      const token = typeof window !== 'undefined' ? localStorage.getItem('nm_token') : null;
      if (address && !token) {
        headers['x-wallet-address'] = address;
      }

      const res = await authFetch('/api/models', {
        method: 'POST',
        headers,
        body: JSON.stringify(model),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || 'Upload failed');
      setMessage('Model created successfully');
      onCreated?.(model);
      setName('');
      setDescription('');
    } catch (err: any) {
      setMessage(err.message || String(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submit} className="card p-6">
      <div className="mb-3">
        <label className="block text-sm font-medium">Name</label>
        <input value={name} onChange={e => setName(e.target.value)} required className="mt-1 w-full rounded border px-2 py-1" />
      </div>

      <div className="mb-3">
        <label className="block text-sm font-medium">Description</label>
        <textarea value={description} onChange={e => setDescription(e.target.value)} required className="mt-1 w-full rounded border px-2 py-1" />
      </div>

      <div className="grid grid-cols-2 gap-3 mb-3">
        <div>
          <label className="block text-sm">Price</label>
          <input value={price} onChange={e => setPrice(e.target.value)} className="mt-1 w-full rounded border px-2 py-1" />
        </div>
        <div>
          <label className="block text-sm">Currency</label>
          <select value={currency} onChange={e => setCurrency(e.target.value as any)} className="mt-1 w-full rounded border px-2 py-1">
            <option value="ETH">ETH</option>
            <option value="MATIC">MATIC</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-4">
        <div>
          <label className="block text-sm">Category</label>
          <select value={category} onChange={e => setCategory(e.target.value)} className="mt-1 w-full rounded border px-2 py-1">
            <option value="computer-vision">computer-vision</option>
            <option value="natural-language">natural-language</option>
            <option value="audio">audio</option>
            <option value="multimodal">multimodal</option>
            <option value="reinforcement-learning">reinforcement-learning</option>
            <option value="other">other</option>
          </select>
        </div>
        <div>
          <label className="block text-sm">Format</label>
          <select value={format} onChange={e => setFormat(e.target.value as any)} className="mt-1 w-full rounded border px-2 py-1">
            <option value="ONNX">ONNX</option>
            <option value="PyTorch">PyTorch</option>
            <option value="TensorFlow">TensorFlow</option>
          </select>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button type="submit" disabled={loading} className="btn-primary">
          {loading ? 'Creating…' : 'Create Model'}
        </button>
        {message && <div className="text-sm text-muted-foreground">{message}</div>}
      </div>
    </form>
  );
}
