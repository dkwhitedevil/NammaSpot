'use client';

import React from 'react';

interface ProofScoreProps {
  score: number;
  size?: 'sm' | 'md' | 'lg';
  showBreakdown?: boolean;
  breakdown?: {
    authenticity: number;
    consistency: number;
    longevity: number;
    communityTrust: number;
  };
}

export default function ProofScore({ 
  score, 
  size = 'md', 
  showBreakdown = false,
  breakdown 
}: ProofScoreProps) {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    if (score >= 40) return 'text-orange-600';
    return 'text-red-600';
  };

  const getScoreBg = (score: number) => {
    if (score >= 80) return 'bg-green-100';
    if (score >= 60) return 'bg-yellow-100';
    if (score >= 40) return 'bg-orange-100';
    return 'bg-red-100';
  };

  const getScoreLabel = (score: number) => {
    if (score >= 80) return 'Highly Trusted';
    if (score >= 60) return 'Moderately Trusted';
    if (score >= 40) return 'Low Trust';
    return 'Not Trusted';
  };

  const sizeClasses = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg'
  };

  const iconSizes = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6'
  };

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-2">
        <div className={`relative p-2 rounded-xl ${
          score >= 80 ? 'bg-gradient-to-br from-green-100 to-emerald-100' :
          score >= 60 ? 'bg-gradient-to-br from-yellow-100 to-amber-100' :
          score >= 40 ? 'bg-gradient-to-br from-orange-100 to-red-100' :
          'bg-gradient-to-br from-red-100 to-pink-100'
        }`}>
          <svg 
            className={`${iconSizes[size]} ${
              score >= 80 ? 'text-green-600' :
              score >= 60 ? 'text-yellow-600' :
              score >= 40 ? 'text-orange-600' :
              'text-red-600'
            }`}
            fill="currentColor" 
            viewBox="0 0 20 20"
          >
            <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
          {score >= 80 && (
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
          )}
        </div>
        <div>
          <div className={`font-bold ${sizeClasses[size]} ${
            score >= 80 ? 'text-green-600' :
            score >= 60 ? 'text-yellow-600' :
            score >= 40 ? 'text-orange-600' :
            'text-red-600'
          }`}>
            {score}/100
          </div>
          <div className={`text-xs font-medium ${
            score >= 80 ? 'text-green-600' :
            score >= 60 ? 'text-yellow-600' :
            score >= 40 ? 'text-orange-600' :
            'text-red-600'
          }`}>
            {getScoreLabel(score)}
          </div>
        </div>
      </div>

      {showBreakdown && breakdown && (
        <div className="bg-gray-50 rounded-xl p-3 space-y-2">
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Authenticity</span>
              <div className="flex items-center gap-1">
                <div className="w-12 bg-gray-200 rounded-full h-1.5">
                  <div 
                    className="bg-blue-500 h-1.5 rounded-full" 
                    style={{ width: `${breakdown.authenticity}%` }}
                  />
                </div>
                <span className="font-medium text-gray-900">{breakdown.authenticity}%</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Consistency</span>
              <div className="flex items-center gap-1">
                <div className="w-12 bg-gray-200 rounded-full h-1.5">
                  <div 
                    className="bg-green-500 h-1.5 rounded-full" 
                    style={{ width: `${breakdown.consistency}%` }}
                  />
                </div>
                <span className="font-medium text-gray-900">{breakdown.consistency}%</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Longevity</span>
              <div className="flex items-center gap-1">
                <div className="w-12 bg-gray-200 rounded-full h-1.5">
                  <div 
                    className="bg-purple-500 h-1.5 rounded-full" 
                    style={{ width: `${breakdown.longevity}%` }}
                  />
                </div>
                <span className="font-medium text-gray-900">{breakdown.longevity}%</span>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Community</span>
              <div className="flex items-center gap-1">
                <div className="w-12 bg-gray-200 rounded-full h-1.5">
                  <div 
                    className="bg-orange-500 h-1.5 rounded-full" 
                    style={{ width: `${breakdown.communityTrust}%` }}
                  />
                </div>
                <span className="font-medium text-gray-900">{breakdown.communityTrust}%</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
