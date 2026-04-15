'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import ProofScore from './ProofScore';
import { Product } from '@/types';

interface ProductCardProps {
  product: Product;
  onClick?: () => void;
}

export default function ProductCard({ product, onClick }: ProductCardProps) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const getRiskBadgeColor = (risk: string) => {
    switch (risk) {
      case 'low': return 'bg-green-100 text-green-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'high': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleImageLoad = () => {
    setImageLoaded(true);
  };

  const handleImageError = () => {
    setImageError(true);
  };

  return (
    <div 
      className="group bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 cursor-pointer overflow-hidden border border-gray-100 hover:border-blue-200 transform hover:-translate-y-1"
      onClick={onClick}
    >
      <div className="relative">
        <div className="aspect-square relative overflow-hidden">
          {!imageLoaded && !imageError && (
            <div className="absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-200 animate-pulse">
              <div className="w-full h-full flex items-center justify-center">
                <svg className="w-8 h-8 text-gray-400 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              </div>
            </div>
          )}
          
          {imageError ? (
            <div className="absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
              <div className="text-center">
                <svg className="w-12 h-12 text-gray-400 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <p className="text-sm text-gray-500">Image not available</p>
              </div>
            </div>
          ) : (
            <Image
              src={product.images[0] || 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80'}
              alt={product.name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
              onLoad={handleImageLoad}
              onError={handleImageError}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              priority={false}
            />
          )}
          
          <div className="absolute top-3 right-3">
            <span className={`px-3 py-1 rounded-full text-xs font-bold backdrop-blur-sm ${
              product.riskLevel === 'low' ? 'bg-green-500/90 text-white' :
              product.riskLevel === 'medium' ? 'bg-yellow-500/90 text-white' :
              'bg-red-500/90 text-white'
            }`}>
              {product.riskLevel.toUpperCase()} RISK
            </span>
          </div>

          {/* Quick actions overlay */}
          <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
            <div className="flex gap-2">
              <button className="flex-1 bg-white/90 backdrop-blur-sm text-gray-900 py-2 px-3 rounded-lg text-xs font-medium hover:bg-white transition-colors">
                Quick View
              </button>
              <button className="flex-1 bg-blue-600/90 backdrop-blur-sm text-white py-2 px-3 rounded-lg text-xs font-medium hover:bg-blue-700 transition-colors">
                View Details
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="p-5">
        <h3 className="font-bold text-gray-900 mb-2 line-clamp-2 text-lg group-hover:text-blue-600 transition-colors">
          {product.name}
        </h3>
        
        <p className="text-gray-600 text-sm mb-4 line-clamp-2 leading-relaxed">
          {product.description}
        </p>

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-bold text-gray-900">${product.price}</span>
          </div>
          <ProofScore score={product.proofScore} size="sm" />
        </div>

        <div className="space-y-2 mb-4">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Verified Proofs</span>
            <span className="font-semibold text-gray-900">{product.totalProofs}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Long-term</span>
            <span className="font-semibold text-gray-900">{product.longTermProofs}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Verified Buyers</span>
            <span className="font-semibold text-gray-900">{product.verifiedBuyers}</span>
          </div>
        </div>

        {product.aiInsights.length > 0 && (
          <div className="pt-4 border-t border-gray-100">
            <div className="flex items-start gap-2">
              <div className="w-5 h-5 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                <svg className="w-3 h-3 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="flex-1">
                <div className="text-xs font-medium text-gray-700 mb-1">AI Insight</div>
                <p className="text-xs text-gray-600 line-clamp-2">
                  {product.aiInsights[0].description}
                </p>
              </div>
            </div>
          </div>
        )}

        <button className="w-full mt-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-2.5 rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all font-medium text-sm shadow-lg btn-glow">
          View Details
        </button>
      </div>
    </div>
  );
}
