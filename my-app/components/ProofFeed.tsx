'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import TrustProfile from './TrustProfile';
import { ProofFeedItem, Proof } from '@/types';

interface ProofFeedProps {
  proofs: ProofFeedItem[];
  onVote?: (proofId: string, vote: 'genuine' | 'suspicious') => void;
}

export default function ProofFeed({ proofs, onVote }: ProofFeedProps) {
  const [filter, setFilter] = useState<'all' | 'verified' | 'long-term' | 'media'>('all');

  const getVerificationBadge = (status: string) => {
    switch (status) {
      case 'verified':
        return (
          <span className="flex items-center gap-1 px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            Verified
          </span>
        );
      case 'pending':
        return (
          <span className="flex items-center gap-1 px-2 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs font-medium">
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
            </svg>
            Pending
          </span>
        );
      case 'suspicious':
        return (
          <span className="flex items-center gap-1 px-2 py-1 bg-red-100 text-red-800 rounded-full text-xs font-medium">
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            Suspicious
          </span>
        );
      default:
        return null;
    }
  };

  const getProofTypeIcon = (type: string) => {
    switch (type) {
      case 'visual':
        return (
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
          </svg>
        );
      case 'usage':
        return (
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
          </svg>
        );
      case 'location':
        return (
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
          </svg>
        );
      default:
        return (
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
          </svg>
        );
    }
  };

  const formatTimeAgo = (date: Date) => {
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    if (diffInHours < 24 * 30) return `${Math.floor(diffInHours / 24)}d ago`;
    return `${Math.floor(diffInHours / (24 * 30))}mo ago`;
  };

  return (
    <div className="space-y-4">
      <div className="flex gap-2 p-1 bg-gray-100 rounded-lg">
        {['all', 'verified', 'long-term', 'media'].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f as any)}
            className={`flex-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
              filter === f
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {proofs.map((item) => (
          <div key={item.proof.id} className="bg-white rounded-lg shadow-md p-4">
            <div className="flex items-start gap-3 mb-3">
              <TrustProfile user={item.user} compact />
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  {getVerificationBadge(item.proof.verificationStatus)}
                  <span className="text-xs text-gray-500">
                    {formatTimeAgo(item.proof.createdAt)}
                  </span>
                </div>
                <p className="text-gray-900 text-sm">{item.proof.notes}</p>
              </div>
            </div>

            {item.proof.mediaUrl && (
              <div className="mb-3">
                <div className="relative aspect-video rounded-lg overflow-hidden bg-gray-100">
                  <Image
                    src={item.proof.mediaUrl}
                    alt="Proof media"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            )}

            {item.proof.metadata.usageData && (
              <div className="mb-3 p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  {getProofTypeIcon('usage')}
                  <span className="text-sm font-medium text-gray-700">Usage Data</span>
                </div>
                <div className="grid grid-cols-3 gap-2 text-xs">
                  {item.proof.metadata.usageData.batteryHealth && (
                    <div>
                      <span className="text-gray-600">Battery:</span>
                      <div className="font-medium">{item.proof.metadata.usageData.batteryHealth}%</div>
                    </div>
                  )}
                  {item.proof.metadata.usageData.screenTime && (
                    <div>
                      <span className="text-gray-600">Screen Time:</span>
                      <div className="font-medium">{item.proof.metadata.usageData.screenTime}h</div>
                    </div>
                  )}
                  {item.proof.metadata.usageData.performance && (
                    <div>
                      <span className="text-gray-600">Performance:</span>
                      <div className="font-medium">{item.proof.metadata.usageData.performance}</div>
                    </div>
                  )}
                </div>
              </div>
            )}

            <div className="flex items-center justify-between pt-3 border-t border-gray-100">
              <div className="flex items-center gap-4">
                <button
                  onClick={() => onVote?.(item.proof.id, 'genuine')}
                  className="flex items-center gap-1 text-sm text-gray-600 hover:text-green-600 transition-colors"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M2 10.5a1.5 1.5 0 113 0v6a1.5 1.5 0 01-3 0v-6zM6 10.333v5.43a2 2 0 001.106 1.79l.05.025A4 4 0 008.943 18h5.416a2 2 0 001.962-1.608l1.2-6A2 2 0 0015.56 8H12V4a2 2 0 00-2-2 1 1 0 00-1 1v.667a4 4 0 01-.8 2.4L6.8 7.933a4 4 0 00-.8 2.4z" />
                  </svg>
                  <span>{item.likes}</span>
                </button>
                <button
                  onClick={() => onVote?.(item.proof.id, 'suspicious')}
                  className="flex items-center gap-1 text-sm text-gray-600 hover:text-red-600 transition-colors"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M18 9.5a1.5 1.5 0 11-3 0v-6a1.5 1.5 0 013 0v6zM14 9.667v-5.43a2 2 0 00-1.105-1.79l-.05-.025A4 4 0 0011.055 2H5.64a2 2 0 00-1.962 1.608l-1.2 6A2 2 0 004.44 12H8v4a2 2 0 002 2 1 1 0 001-1v-.667a4 4 0 01.8-2.4l1.4-1.866a4 4 0 00.8-2.4z" />
                  </svg>
                  <span>{item.dislikes}</span>
                </button>
              </div>
              
              <div className="flex items-center gap-2">
                {getProofTypeIcon(item.proof.type)}
                <span className="text-xs text-gray-500 capitalize">{item.proof.type}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
