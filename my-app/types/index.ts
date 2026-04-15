export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  trustScore: number;
  badges: Badge[];
  proofContributions: number;
  expertise: string[];
  level: 'bronze' | 'silver' | 'gold' | 'expert';
  createdAt: Date;
  updatedAt: Date;
}

export interface Badge {
  id: string;
  name: string;
  icon: string;
  description: string;
  earnedAt: Date;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  images: string[];
  category: string;
  proofScore: number;
  totalProofs: number;
  longTermProofs: number;
  verifiedBuyers: number;
  riskLevel: 'low' | 'medium' | 'high';
  aiInsights: AIInsight[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Proof {
  id: string;
  userId: string;
  productId: string;
  type: 'visual' | 'usage' | 'location' | 'transaction' | 'work';
  mediaUrl?: string;
  metadata: ProofMetadata;
  notes?: string;
  verificationStatus: 'pending' | 'verified' | 'rejected' | 'suspicious';
  authenticityScore: number;
  communityVotes: CommunityVote[];
  aiAnalysis?: AIAnalysis;
  createdAt: Date;
}

export interface ProofMetadata {
  timestamp: Date;
  deviceInfo?: string;
  location?: {
    lat: number;
    lng: number;
  };
  exifData?: any;
  usageData?: {
    batteryHealth?: number;
    screenTime?: number;
    performance?: string;
  };
}

export interface CommunityVote {
  userId: string;
  vote: 'genuine' | 'suspicious';
  timestamp: Date;
}

export interface AIInsight {
  id: string;
  type: 'warning' | 'positive' | 'neutral';
  title: string;
  description: string;
  confidence: number;
  basedOnProofs: number;
}

export interface AIAnalysis {
  authenticityScore: number;
  duplicateDetected: boolean;
  aiGenerated: boolean;
  editingDetected: boolean;
  patternAnalysis: string;
}

export interface ProofScoreBreakdown {
  authenticity: number;
  consistency: number;
  longevity: number;
  communityTrust: number;
  total: number;
}

export interface SearchFilters {
  minProofScore?: number;
  longTermOnly?: boolean;
  verifiedUsersOnly?: boolean;
  category?: string;
  priceRange?: {
    min: number;
    max: number;
  };
}

export interface ProofFeedItem {
  proof: Proof;
  user: User;
  likes: number;
  dislikes: number;
  comments: Comment[];
}

export interface Comment {
  id: string;
  userId: string;
  content: string;
  createdAt: Date;
}

export interface PerformanceGraph {
  batteryDegradation: {
    month: string;
    health: number;
  }[];
  performanceTrends: {
    date: string;
    score: number;
  }[];
}
