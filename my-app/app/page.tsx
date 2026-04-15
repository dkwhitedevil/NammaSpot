'use client';

import { useState } from 'react';
import ProductCard from '@/components/ProductCard';
import ProofScore from '@/components/ProofScore';
import { Product } from '@/types';

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  
  // Mock data for demonstration with real Google images
  const trendingProducts: Product[] = [
    {
      id: '1',
      name: 'iPhone 15 Pro Max',
      description: 'Latest iPhone with titanium design and A17 Pro chip',
      price: 1199,
      images: [
        'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800&q=80',
        'https://images.unsplash.com/photo-1591334163115-e6b3b5ab8d9b?w=800&q=80',
        'https://images.unsplash.com/photo-1591334163115-e6b3b5ab8d9b?w=800&q=80'
      ],
      category: 'Electronics',
      proofScore: 87,
      totalProofs: 120,
      longTermProofs: 48,
      verifiedBuyers: 95,
      riskLevel: 'low' as const,
      aiInsights: [
        {
          id: '1',
          type: 'warning' as const,
          title: 'Battery Life',
          description: 'Users report 15% battery degradation after 6 months of heavy use',
          confidence: 0.85,
          basedOnProofs: 45
        }
      ],
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      id: '2',
      name: 'Sony WH-1000XM5',
      description: 'Industry leading noise canceling headphones',
      price: 399,
      images: [
        'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80',
        'https://images.unsplash.com/photo-1484704899709-f7ecf12586dd?w=800&q=80',
        'https://images.unsplash.com/photo-1484704899709-f7ecf12586dd?w=800&q=80'
      ],
      category: 'Electronics',
      proofScore: 92,
      totalProofs: 89,
      longTermProofs: 67,
      verifiedBuyers: 78,
      riskLevel: 'low' as const,
      aiInsights: [
        {
          id: '2',
          type: 'positive' as const,
          title: 'Durability',
          description: 'Excellent build quality, users report minimal wear after 1+ years',
          confidence: 0.92,
          basedOnProofs: 32
        }
      ],
      createdAt: new Date(),
      updatedAt: new Date()
    },
    {
      id: '3',
      name: 'MacBook Air M2',
      description: 'Ultra-thin laptop with M2 chip and all-day battery',
      price: 999,
      images: [
        'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&q=80',
        'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80',
        'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80'
      ],
      category: 'Electronics',
      proofScore: 78,
      totalProofs: 156,
      longTermProofs: 89,
      verifiedBuyers: 134,
      riskLevel: 'medium' as const,
      aiInsights: [
        {
          id: '3',
          type: 'neutral' as const,
          title: 'Performance',
          description: 'Great for everyday tasks, but struggles with heavy video editing',
          confidence: 0.78,
          basedOnProofs: 28
        }
      ],
      createdAt: new Date(),
      updatedAt: new Date()
    }
  ];

  const mostTrustedProducts = trendingProducts.filter(p => p.proofScore >= 85);
  const riskyProducts = [
    {
      id: '4',
      name: 'Budget Android Phone X',
      description: 'Low-cost smartphone with basic features',
      price: 199,
      images: [
        'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80',
        'https://images.unsplash.com/photo-1580910051074-3eb694886505?w=800&q=80',
        'https://images.unsplash.com/photo-1565044963248-23a6a742e3f5?w=800&q=80'
      ],
      category: 'Electronics',
      proofScore: 32,
      totalProofs: 12,
      longTermProofs: 2,
      verifiedBuyers: 8,
      riskLevel: 'high' as const,
      aiInsights: [
        {
          id: '4',
          type: 'warning' as const,
          title: 'Reliability Issues',
          description: 'High failure rate reported within 3 months of purchase',
          confidence: 0.91,
          basedOnProofs: 8
        }
      ],
      createdAt: new Date(),
      updatedAt: new Date()
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Premium Header */}
      <header className="bg-white/80 backdrop-blur-lg shadow-sm border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl flex items-center justify-center shadow-lg">
                  <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-700 bg-clip-text text-transparent">ProofCart</h1>
                <div className="text-xs text-gray-500">Trust Layer</div>
              </div>
            </div>
            <nav className="hidden md:flex items-center gap-8">
              <button className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Explore</button>
              <button className="text-gray-700 hover:text-blue-600 font-medium transition-colors">How it Works</button>
              <button className="text-gray-700 hover:text-blue-600 font-medium transition-colors">Community</button>
              <button className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg">
                Get Started
              </button>
            </nav>
            <div className="md:hidden">
              <button className="p-2 rounded-lg hover:bg-gray-100">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Premium Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 opacity-90"></div>
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse animation-delay-2000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse animation-delay-4000"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-6">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-white text-sm font-medium">🛡️ 45.2K Verified Proofs • 89% Accuracy</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Trust-Based Marketplace
              <span className="block text-3xl md:text-4xl mt-2 text-blue-100">Built on Proof, Not Opinions</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto leading-relaxed">
              Every product backed by verifiable real-world proof from trusted users.
              <span className="block text-lg mt-2">No more fake reviews. No more marketing hype. Just truth.</span>
            </p>
            
            <div className="max-w-2xl mx-auto mb-8">
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-indigo-400 rounded-2xl blur-lg opacity-75 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-2">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search products with real proof..."
                    className="w-full px-6 py-4 bg-white/90 text-gray-900 placeholder-gray-500 text-lg rounded-xl focus:outline-none focus:ring-4 focus:ring-white/30"
                  />
                  <button className="absolute right-3 top-1/2 transform -translate-y-1/2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </button>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                <span className="text-sm text-blue-100">Try:</span>
                {['Best phone with real battery proof', 'Laptop with long-term usage data', 'Headphones with durability tests'].map((suggestion) => (
                  <button
                    key={suggestion}
                    onClick={() => setSearchQuery(suggestion)}
                    className="text-sm bg-white/10 backdrop-blur-sm border border-white/20 px-3 py-1 rounded-full text-white hover:bg-white/20 transition-colors"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="flex flex-wrap justify-center gap-6 text-white">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="font-medium">AI Verified</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="font-medium">100% Real Data</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span className="font-medium">Community Trusted</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Premium Trust Metrics */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Trust by the Numbers</h2>
            <p className="text-lg text-gray-600">Real impact from verified proof contributions</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="group relative bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-2xl border border-blue-100 hover:shadow-lg transition-all">
              <div className="absolute top-0 right-0 w-20 h-20 bg-blue-500 rounded-full filter blur-2xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
              <div className="relative">
                <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-2">2,847</div>
                <div className="text-gray-700 font-medium">Verified Products</div>
                <div className="text-sm text-gray-500 mt-1">+127 this week</div>
              </div>
            </div>
            
            <div className="group relative bg-gradient-to-br from-green-50 to-emerald-50 p-8 rounded-2xl border border-green-100 hover:shadow-lg transition-all">
              <div className="absolute top-0 right-0 w-20 h-20 bg-green-500 rounded-full filter blur-2xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
              <div className="relative">
                <div className="text-4xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mb-2">45.2K</div>
                <div className="text-gray-700 font-medium">Real Proofs</div>
                <div className="text-sm text-gray-500 mt-1">AI verified</div>
              </div>
            </div>
            
            <div className="group relative bg-gradient-to-br from-purple-50 to-pink-50 p-8 rounded-2xl border border-purple-100 hover:shadow-lg transition-all">
              <div className="absolute top-0 right-0 w-20 h-20 bg-purple-500 rounded-full filter blur-2xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
              <div className="relative">
                <div className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">89%</div>
                <div className="text-gray-700 font-medium">Accuracy Rate</div>
                <div className="text-sm text-gray-500 mt-1">Industry leading</div>
              </div>
            </div>
            
            <div className="group relative bg-gradient-to-br from-orange-50 to-red-50 p-8 rounded-2xl border border-orange-100 hover:shadow-lg transition-all">
              <div className="absolute top-0 right-0 w-20 h-20 bg-orange-500 rounded-full filter blur-2xl opacity-20 group-hover:opacity-30 transition-opacity"></div>
              <div className="relative">
                <div className="text-4xl font-bold bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent mb-2">12.3K</div>
                <div className="text-gray-700 font-medium">Trust Contributors</div>
                <div className="text-sm text-gray-500 mt-1">Active users</div>
              </div>
            </div>
          </div>
        </div>
      </section>

        {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Trending by Proof Activity */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-2xl font-bold text-gray-900">🔥 Trending by Proof Activity</h3>
              <p className="text-gray-600 mt-1">Products with the most recent verified proofs</p>
            </div>
            <button className="text-blue-600 hover:text-blue-700 font-medium">View All →</button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {trendingProducts.map((product) => (
              <ProductCard 
                key={product.id} 
                product={product}
                onClick={() => console.log('Product clicked:', product.id)}
              />
            ))}
          </div>
        </section>

        {/* Most Trusted Products */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-2xl font-bold text-gray-900">🛡️ Most Trusted Products</h3>
              <p className="text-gray-600 mt-1">Highest proof scores with long-term verification</p>
            </div>
            <button className="text-blue-600 hover:text-blue-700 font-medium">View All →</button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {mostTrustedProducts.map((product) => (
              <ProductCard 
                key={product.id} 
                product={product}
                onClick={() => console.log('Product clicked:', product.id)}
              />
            ))}
          </div>
        </section>

        {/* Risky / Low Proof Score */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-2xl font-bold text-gray-900">⚠️ Risky / Low Proof Score</h3>
              <p className="text-gray-600 mt-1">Products with insufficient proof or negative feedback</p>
            </div>
            <button className="text-blue-600 hover:text-blue-700 font-medium">View All →</button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {riskyProducts.map((product) => (
              <ProductCard 
                key={product.id} 
                product={product}
                onClick={() => console.log('Product clicked:', product.id)}
              />
            ))}
          </div>
        </section>

        {/* AI Insights Section */}
        <section className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-8 mb-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">🧠 AI-Powered Insights</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-4 rounded-lg">
              <div className="text-sm font-medium text-red-600 mb-2">Common Issue Detected</div>
              <div className="text-gray-900">Battery heating after 2 months of gaming</div>
              <div className="text-xs text-gray-600 mt-2">Based on 45 verified proofs</div>
            </div>
            <div className="bg-white p-4 rounded-lg">
              <div className="text-sm font-medium text-green-600 mb-2">Best Feature</div>
              <div className="text-gray-900">Camera quality exceeds expectations</div>
              <div className="text-xs text-gray-600 mt-2">Based on 78 verified proofs</div>
            </div>
            <div className="bg-white p-4 rounded-lg">
              <div className="text-sm font-medium text-yellow-600 mb-2">Usage Pattern</div>
              <div className="text-gray-900">Most users prefer for photography</div>
              <div className="text-xs text-gray-600 mt-2">Based on 92 verified proofs</div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                </div>
                <span className="text-xl font-bold">ProofCart</span>
              </div>
              <p className="text-gray-400">The trust layer of the internet</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-gray-400">
                <li><button className="hover:text-white">How it Works</button></li>
                <li><button className="hover:text-white">Features</button></li>
                <li><button className="hover:text-white">Pricing</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Community</h4>
              <ul className="space-y-2 text-gray-400">
                <li><button className="hover:text-white">Contributors</button></li>
                <li><button className="hover:text-white">Guidelines</button></li>
                <li><button className="hover:text-white">Trust Score</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><button className="hover:text-white">About</button></li>
                <li><button className="hover:text-white">Blog</button></li>
                <li><button className="hover:text-white">Contact</button></li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
