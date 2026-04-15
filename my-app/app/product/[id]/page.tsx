'use client';

import { useState } from 'react';
import Image from 'next/image';
import ProofScore from '@/components/ProofScore';
import ProofFeed from '@/components/ProofFeed';
import TrustProfile from '@/components/TrustProfile';
import { Product, ProofFeedItem, User, ProofScoreBreakdown } from '@/types';

export default function ProductPage({ params }: { params: { id: string } }) {
  const [selectedTab, setSelectedTab] = useState<'overview' | 'proofs' | 'analytics'>('overview');
  
  // Mock product data with real images
  const product: Product = {
    id: params.id,
    name: 'iPhone 15 Pro Max',
    description: 'Latest iPhone with titanium design and A17 Pro chip. Features a 6.7-inch Super Retina XDR display, advanced camera system, and all-day battery life.',
    price: 1199,
    images: [
      'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=1200&q=80',
      'https://images.unsplash.com/photo-1591334163115-e6b3b5ab8d9b?w=1200&q=80',
      'https://images.unsplash.com/photo-1591334163115-e6b3b5ab8d9b?w=1200&q=80'
    ],
    category: 'Electronics',
    proofScore: 87,
    totalProofs: 120,
    longTermProofs: 48,
    verifiedBuyers: 95,
    riskLevel: 'low',
    aiInsights: [
      {
        id: '1',
        type: 'warning',
        title: 'Battery Life',
        description: 'Users report 15% battery degradation after 6 months of heavy use',
        confidence: 0.85,
        basedOnProofs: 45
      },
      {
        id: '2',
        type: 'positive',
        title: 'Camera Quality',
        description: 'Exceptional photo and video quality, especially in low light conditions',
        confidence: 0.92,
        basedOnProofs: 78
      },
      {
        id: '3',
        type: 'neutral',
        title: 'Gaming Performance',
        description: 'Excellent for most games but can get warm during extended sessions',
        confidence: 0.78,
        basedOnProofs: 32
      }
    ],
    createdAt: new Date(),
    updatedAt: new Date()
  };

  const scoreBreakdown: ProofScoreBreakdown = {
    authenticity: 91,
    consistency: 85,
    longevity: 78,
    communityTrust: 89,
    total: 87
  };

  // Mock user data with real images
  const mockUser: User = {
    id: '1',
    name: 'Sarah Chen',
    email: 'sarah@example.com',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b332c1ca?w=150&q=80',
    trustScore: 92,
    badges: [
      {
        id: '1',
        name: 'Verified Buyer',
        icon: 'check',
        description: 'Verified purchase',
        earnedAt: new Date()
      },
      {
        id: '2',
        name: 'Long-term Tester',
        icon: 'clock',
        description: '6+ months usage',
        earnedAt: new Date()
      }
    ],
    proofContributions: 45,
    expertise: ['Electronics', 'Photography'],
    level: 'gold',
    createdAt: new Date(),
    updatedAt: new Date()
  };

  // Mock proof feed data
  const proofFeedItems: ProofFeedItem[] = [
    {
      proof: {
        id: '1',
        userId: '1',
        productId: product.id,
        type: 'visual',
        mediaUrl: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800&q=80',
        metadata: {
          timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
          deviceInfo: 'iPhone 15 Pro Max',
          exifData: {}
        },
        notes: 'After 3 months of heavy use, still looks brand new. Camera quality is outstanding!',
        verificationStatus: 'verified',
        authenticityScore: 94,
        communityVotes: [],
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
      },
      user: mockUser,
      likes: 45,
      dislikes: 2,
      comments: []
    },
    {
      proof: {
        id: '2',
        userId: '2',
        productId: product.id,
        type: 'usage',
        metadata: {
          timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
          usageData: {
            batteryHealth: 92,
            screenTime: 6.5,
            performance: 'Excellent'
          }
        },
        notes: 'Battery health at 92% after 5 months. Heavy usage includes gaming and photography.',
        verificationStatus: 'verified',
        authenticityScore: 88,
        communityVotes: [],
        createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000)
      },
      user: {
        ...mockUser,
        id: '2',
        name: 'Mike Johnson',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80',
        trustScore: 78,
        proofContributions: 23
      },
      likes: 32,
      dislikes: 1,
      comments: []
    }
  ];

  const handleVote = (proofId: string, vote: 'genuine' | 'suspicious') => {
    console.log('Voted:', proofId, vote);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <h1 className="text-xl font-bold text-gray-900">ProofCart</h1>
            </div>
            <nav className="flex items-center gap-6">
              <button className="text-gray-600 hover:text-gray-900">← Back</button>
            </nav>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Product Overview */}
            <section className="bg-white rounded-lg shadow-sm p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="aspect-square relative rounded-lg overflow-hidden bg-gray-100">
                    <Image
                      src={product.images[0]}
                      alt={product.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex gap-2">
                    {product.images.slice(1).map((image, index) => (
                      <div key={index} className="w-20 h-20 relative rounded-lg overflow-hidden bg-gray-100">
                        <Image
                          src={image}
                          alt={`${product.name} ${index + 2}`}
                          fill
                          className="object-cover"
                        />
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h1 className="text-2xl font-bold text-gray-900">{product.name}</h1>
                  <p className="text-gray-600">{product.description}</p>
                  
                  <div className="flex items-center justify-between">
                    <div className="text-3xl font-bold text-gray-900">${product.price}</div>
                    <ProofScore score={product.proofScore} size="lg" />
                  </div>

                  <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 font-medium">
                    Buy Now
                  </button>
                  
                  <div className="text-center text-sm text-gray-600">
                    🛡️ Protected by ProofCart's Trust Guarantee
                  </div>
                </div>
              </div>
            </section>

            {/* Tabs */}
            <div className="bg-white rounded-lg shadow-sm">
              <div className="border-b border-gray-200">
                <nav className="flex">
                  {['overview', 'proofs', 'analytics'].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setSelectedTab(tab as any)}
                      className={`flex-1 px-6 py-3 text-sm font-medium capitalize ${
                        selectedTab === tab
                          ? 'text-blue-600 border-b-2 border-blue-600'
                          : 'text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </nav>
              </div>

              <div className="p-6">
                {selectedTab === 'overview' && (
                  <div className="space-y-6">
                    {/* Proof Score Breakdown */}
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Proof Score Analysis</h3>
                      <ProofScore 
                        score={product.proofScore} 
                        size="md" 
                        showBreakdown={true}
                        breakdown={scoreBreakdown}
                      />
                    </div>

                    {/* Key Metrics */}
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Trust Metrics</h3>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="text-center p-4 bg-gray-50 rounded-lg">
                          <div className="text-2xl font-bold text-gray-900">{product.totalProofs}</div>
                          <div className="text-sm text-gray-600">Total Proofs</div>
                        </div>
                        <div className="text-center p-4 bg-gray-50 rounded-lg">
                          <div className="text-2xl font-bold text-gray-900">{product.longTermProofs}</div>
                          <div className="text-sm text-gray-600">Long-term</div>
                        </div>
                        <div className="text-center p-4 bg-gray-50 rounded-lg">
                          <div className="text-2xl font-bold text-gray-900">{product.verifiedBuyers}</div>
                          <div className="text-sm text-gray-600">Verified Buyers</div>
                        </div>
                        <div className="text-center p-4 bg-gray-50 rounded-lg">
                          <div className="text-2xl font-bold text-green-600">{product.riskLevel}</div>
                          <div className="text-sm text-gray-600">Risk Level</div>
                        </div>
                      </div>
                    </div>

                    {/* AI Insights */}
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">🧠 AI Insights</h3>
                      <div className="space-y-3">
                        {product.aiInsights.map((insight) => (
                          <div key={insight.id} className="p-4 border border-gray-200 rounded-lg">
                            <div className="flex items-start gap-3">
                              <div className={`w-2 h-2 rounded-full mt-2 ${
                                insight.type === 'warning' ? 'bg-yellow-500' :
                                insight.type === 'positive' ? 'bg-green-500' : 'bg-blue-500'
                              }`} />
                              <div className="flex-1">
                                <div className="font-medium text-gray-900">{insight.title}</div>
                                <div className="text-sm text-gray-600 mt-1">{insight.description}</div>
                                <div className="text-xs text-gray-500 mt-2">
                                  Confidence: {Math.round(insight.confidence * 100)}% • 
                                  Based on {insight.basedOnProofs} proofs
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {selectedTab === 'proofs' && (
                  <ProofFeed proofs={proofFeedItems} onVote={handleVote} />
                )}

                {selectedTab === 'analytics' && (
                  <div className="space-y-6">
                    <h3 className="text-lg font-semibold text-gray-900">Performance Analytics</h3>
                    
                    {/* Battery Degradation Chart */}
                    <div>
                      <h4 className="font-medium text-gray-900 mb-3">Battery Health Over Time</h4>
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <div className="space-y-2">
                          {[100, 95, 92, 87, 82].map((health, index) => (
                            <div key={index} className="flex items-center gap-4">
                              <div className="w-16 text-sm text-gray-600">Month {index}</div>
                              <div className="flex-1 bg-gray-200 rounded-full h-4">
                                <div 
                                  className="bg-green-500 h-4 rounded-full"
                                  style={{ width: `${health}%` }}
                                />
                              </div>
                              <div className="w-12 text-sm font-medium">{health}%</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Common Issues */}
                    <div>
                      <h4 className="font-medium text-gray-900 mb-3">Common Issues Reported</h4>
                      <div className="space-y-2">
                        <div className="flex justify-between items-center p-3 bg-yellow-50 rounded-lg">
                          <span className="text-sm">Heating during gaming</span>
                          <span className="text-sm font-medium">23 users</span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-yellow-50 rounded-lg">
                          <span className="text-sm">Battery drain with 5G</span>
                          <span className="text-sm font-medium">18 users</span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                          <span className="text-sm">No major issues</span>
                          <span className="text-sm font-medium">67 users</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Trust Warning */}
            {product.riskLevel !== 'low' && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <svg className="w-5 h-5 text-yellow-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                  <span className="font-medium text-yellow-800">Trust Warning</span>
                </div>
                <p className="text-sm text-yellow-700">
                  This product has {product.riskLevel} risk based on limited proof or negative feedback. 
                  Proceed with caution.
                </p>
              </div>
            )}

            {/* Top Contributors */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Top Contributors</h3>
              <div className="space-y-3">
                {[mockUser, mockUser, mockUser].map((user, index) => (
                  <TrustProfile key={index} user={{...user, id: user.id + index}} compact />
                ))}
              </div>
            </div>

            {/* Upload Proof CTA */}
            <div className="bg-blue-50 rounded-lg p-6">
              <h3 className="font-semibold text-gray-900 mb-2">Have this product?</h3>
              <p className="text-sm text-gray-600 mb-4">
                Share your experience and help others make informed decisions.
              </p>
              <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 text-sm font-medium">
                Upload Proof
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
