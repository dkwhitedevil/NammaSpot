'use client';

import { useState } from 'react';
import Image from 'next/image';
import ProofScore from '@/components/ProofScore';
import TrustProfile from '@/components/TrustProfile';
import { User, Badge, ProofFeedItem } from '@/types';

export default function UserProfilePage({ params }: { params: { id: string } }) {
  const [activeTab, setActiveTab] = useState<'overview' | 'proofs' | 'analytics'>('overview');

  // Mock user data
  const user: User = {
    id: params.id,
    name: 'Sarah Chen',
    email: 'sarah@example.com',
    avatar: '/sarah-avatar.jpg',
    trustScore: 92,
    badges: [
      {
        id: '1',
        name: 'Verified Buyer',
        icon: 'check',
        description: 'Verified purchase proof',
        earnedAt: new Date('2024-01-15')
      },
      {
        id: '2',
        name: 'Long-term Tester',
        icon: 'clock',
        description: '6+ months of product testing',
        earnedAt: new Date('2024-03-20')
      },
      {
        id: '3',
        name: 'Photo Expert',
        icon: 'camera',
        description: 'High-quality visual proofs',
        earnedAt: new Date('2024-02-10')
      },
      {
        id: '4',
        name: 'Community Leader',
        icon: 'star',
        description: 'Top 10% contributor',
        earnedAt: new Date('2024-04-05')
      }
    ],
    proofContributions: 45,
    expertise: ['Electronics', 'Photography', 'Gaming'],
    level: 'gold',
    createdAt: new Date('2023-06-15'),
    updatedAt: new Date()
  };

  const mockProofs: ProofFeedItem[] = [
    {
      proof: {
        id: '1',
        userId: user.id,
        productId: '1',
        type: 'visual',
        mediaUrl: '/proof-1.jpg',
        metadata: {
          timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
          deviceInfo: 'iPhone 15 Pro Max'
        },
        notes: 'After 3 months of heavy use, still looks brand new. Camera quality is outstanding!',
        verificationStatus: 'verified',
        authenticityScore: 94,
        communityVotes: [],
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000)
      },
      user: user,
      likes: 45,
      dislikes: 2,
      comments: []
    },
    {
      proof: {
        id: '2',
        userId: user.id,
        productId: '2',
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
      user: user,
      likes: 32,
      dislikes: 1,
      comments: []
    }
  ];

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'expert': return 'from-purple-600 to-purple-800';
      case 'gold': return 'from-yellow-500 to-yellow-700';
      case 'silver': return 'from-gray-400 to-gray-600';
      case 'bronze': return 'from-orange-600 to-orange-800';
      default: return 'from-gray-400 to-gray-600';
    }
  };

  const getBadgeIcon = (badgeName: string) => {
    switch (badgeName.toLowerCase()) {
      case 'verified buyer':
        return (
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
        );
      case 'long-term tester':
        return (
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
          </svg>
        );
      case 'photo expert':
        return (
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
          </svg>
        );
      case 'community leader':
        return (
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        );
      default:
        return (
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        );
    }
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
            
            {/* Profile Header */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-start gap-6">
                <div className="relative">
                  <div className="w-24 h-24 rounded-full bg-gray-200 flex items-center justify-center">
                    {user.avatar ? (
                      <Image
                        src={user.avatar}
                        alt={user.name}
                        width={96}
                        height={96}
                        className="rounded-full"
                      />
                    ) : (
                      <span className="text-3xl font-medium text-gray-600">
                        {user.name.charAt(0).toUpperCase()}
                      </span>
                    )}
                  </div>
                  <div className={`absolute -bottom-2 -right-2 px-3 py-1 rounded-full text-xs font-bold text-white bg-gradient-to-r ${getLevelColor(user.level)}`}>
                    {user.level.toUpperCase()}
                  </div>
                </div>
                
                <div className="flex-1">
                  <h1 className="text-2xl font-bold text-gray-900 mb-2">{user.name}</h1>
                  <p className="text-gray-600 mb-4">Trusted contributor helping others make informed decisions</p>
                  
                  <div className="flex items-center gap-6 mb-4">
                    <ProofScore score={user.trustScore} size="md" />
                    <div className="text-center">
                      <div className="text-2xl font-bold text-gray-900">{user.proofContributions}</div>
                      <div className="text-sm text-gray-600">Proofs Shared</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-gray-900">{Math.floor(user.trustScore * 23)}</div>
                      <div className="text-sm text-gray-600">People Trust</div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {user.expertise.map((skill, index) => (
                      <span key={index} className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="bg-white rounded-lg shadow-sm">
              <div className="border-b border-gray-200">
                <nav className="flex">
                  {['overview', 'proofs', 'analytics'].map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab as any)}
                      className={`flex-1 px-6 py-3 text-sm font-medium capitalize ${
                        activeTab === tab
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
                {activeTab === 'overview' && (
                  <div className="space-y-6">
                    {/* Stats Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="text-center p-4 bg-gray-50 rounded-lg">
                        <div className="text-2xl font-bold text-green-600">94%</div>
                        <div className="text-sm text-gray-600">Authenticity</div>
                      </div>
                      <div className="text-center p-4 bg-gray-50 rounded-lg">
                        <div className="text-2xl font-bold text-blue-600">89%</div>
                        <div className="text-sm text-gray-600">Consistency</div>
                      </div>
                      <div className="text-center p-4 bg-gray-50 rounded-lg">
                        <div className="text-2xl font-bold text-purple-600">6.2</div>
                        <div className="text-sm text-gray-600">Avg. Rating</div>
                      </div>
                      <div className="text-center p-4 bg-gray-50 rounded-lg">
                        <div className="text-2xl font-bold text-orange-600">12</div>
                        <div className="text-sm text-gray-600">Months Active</div>
                      </div>
                    </div>

                    {/* Bio */}
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">About</h3>
                      <p className="text-gray-600">
                        Tech enthusiast and early adopter passionate about testing new gadgets and sharing honest, detailed feedback. 
                        I believe in helping others make informed purchasing decisions through real-world usage data and authentic experiences.
                      </p>
                    </div>

                    {/* Recent Achievements */}
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">Recent Achievements</h3>
                      <div className="space-y-2">
                        <div className="flex items-center gap-3 p-3 bg-yellow-50 rounded-lg">
                          <svg className="w-5 h-5 text-yellow-600" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                          <div>
                            <div className="font-medium text-gray-900">Reached Gold Level</div>
                            <div className="text-sm text-gray-600">Maintained 90+ trust score for 3 months</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                          <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                          <div>
                            <div className="font-medium text-gray-900">50+ Verified Proofs</div>
                            <div className="text-sm text-gray-600">Consistently high-quality contributions</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'proofs' && (
                  <div className="space-y-4">
                    {mockProofs.map((item, index) => (
                      <div key={index} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex items-start gap-3 mb-3">
                          <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center">
                            <span className="text-sm font-medium">{user.name.charAt(0)}</span>
                          </div>
                          <div className="flex-1">
                            <div className="font-medium text-gray-900">{user.name}</div>
                            <div className="text-sm text-gray-600">
                              {item.proof.createdAt.toLocaleDateString()}
                            </div>
                          </div>
                        </div>
                        <p className="text-gray-700 mb-2">{item.proof.notes}</p>
                        {item.proof.mediaUrl && (
                          <div className="mb-3">
                            <div className="w-full h-48 bg-gray-100 rounded-lg flex items-center justify-center">
                              <span className="text-gray-500">Image: {item.proof.mediaUrl}</span>
                            </div>
                          </div>
                        )}
                        <div className="flex items-center gap-4 text-sm text-gray-600">
                          <span>👍 {item.likes}</span>
                          <span>👎 {item.dislikes}</span>
                          <span>✅ Verified</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === 'analytics' && (
                  <div className="space-y-6">
                    <h3 className="text-lg font-semibold text-gray-900">Trust Analytics</h3>
                    
                    <div className="space-y-4">
                      <div>
                        <div className="flex justify-between mb-2">
                          <span className="text-sm font-medium text-gray-700">Proof Authenticity</span>
                          <span className="text-sm text-gray-600">94%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-green-500 h-2 rounded-full" style={{ width: '94%' }} />
                        </div>
                      </div>
                      
                      <div>
                        <div className="flex justify-between mb-2">
                          <span className="text-sm font-medium text-gray-700">Community Trust</span>
                          <span className="text-sm text-gray-600">89%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-blue-500 h-2 rounded-full" style={{ width: '89%' }} />
                        </div>
                      </div>
                      
                      <div>
                        <div className="flex justify-between mb-2">
                          <span className="text-sm font-medium text-gray-700">Long-term Consistency</span>
                          <span className="text-sm text-gray-600">92%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div className="bg-purple-500 h-2 rounded-full" style={{ width: '92%' }} />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 pt-4">
                      <div className="text-center p-4 bg-gray-50 rounded-lg">
                        <div className="text-xl font-bold text-gray-900">4.8</div>
                        <div className="text-sm text-gray-600">Avg. Proof Quality</div>
                      </div>
                      <div className="text-center p-4 bg-gray-50 rounded-lg">
                        <div className="text-xl font-bold text-gray-900">98%</div>
                        <div className="text-sm text-gray-600">Verification Rate</div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* All Badges */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="font-semibold text-gray-900 mb-4">All Badges</h3>
              <div className="space-y-3">
                {user.badges.map((badge: Badge) => (
                  <div key={badge.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                    <div className="text-blue-600">
                      {getBadgeIcon(badge.name)}
                    </div>
                    <div>
                      <div className="font-medium text-gray-900 text-sm">{badge.name}</div>
                      <div className="text-xs text-gray-600">{badge.description}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Trust Impact */}
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Trust Impact</h3>
              <div className="space-y-3">
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">2,347</div>
                  <div className="text-sm text-gray-600">People helped make decisions</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">$45.2K</div>
                  <div className="text-sm text-gray-600">Value of prevented bad purchases</div>
                </div>
              </div>
            </div>

            {/* Connect */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Connect</h3>
              <div className="space-y-3">
                <button className="w-full py-2 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium">
                  Follow User
                </button>
                <button className="w-full py-2 px-4 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium">
                  Message
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
