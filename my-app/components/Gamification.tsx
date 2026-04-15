'use client';

import { useState } from 'react';
import { User, Badge } from '@/types';

interface GamificationProps {
  user: User;
}

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  progress: number;
  maxProgress: number;
  unlocked: boolean;
  reward: string;
}

export default function Gamification({ user }: GamificationProps) {
  const [showRewards, setShowRewards] = useState(false);

  const achievements: Achievement[] = [
    {
      id: '1',
      title: 'First Proof',
      description: 'Upload your first product proof',
      icon: '🎯',
      progress: user.proofContributions >= 1 ? 1 : 0,
      maxProgress: 1,
      unlocked: user.proofContributions >= 1,
      reward: '10 Trust Points'
    },
    {
      id: '2',
      title: 'Proof Pioneer',
      description: 'Upload 10 verified proofs',
      icon: '🚀',
      progress: Math.min(user.proofContributions, 10),
      maxProgress: 10,
      unlocked: user.proofContributions >= 10,
      reward: '50 Trust Points + Bronze Badge'
    },
    {
      id: '3',
      title: 'Trust Builder',
      description: 'Reach 50 proof contributions',
      icon: '🏗️',
      progress: Math.min(user.proofContributions, 50),
      maxProgress: 50,
      unlocked: user.proofContributions >= 50,
      reward: '100 Trust Points + Silver Badge'
    },
    {
      id: '4',
      title: 'Community Leader',
      description: 'Help 100+ people make decisions',
      icon: '👑',
      progress: Math.min(Math.floor(user.trustScore * 1.2), 100),
      maxProgress: 100,
      unlocked: user.trustScore >= 85,
      reward: '200 Trust Points + Gold Badge'
    },
    {
      id: '5',
      title: 'Expert Contributor',
      description: 'Maintain 90+ trust score for 3 months',
      icon: '⭐',
      progress: user.trustScore >= 90 ? 100 : (user.trustScore / 90) * 100,
      maxProgress: 100,
      unlocked: user.trustScore >= 90,
      reward: '500 Trust Points + Expert Badge'
    }
  ];

  const rewards = [
    { id: '1', name: 'Amazon Gift Card', points: 1000, icon: '🎁' },
    { id: '2', name: 'Early Access Features', points: 500, icon: '🔓' },
    { id: '3', name: 'Profile Badge Pack', points: 300, icon: '🏅' },
    { id: '4', name: 'Verified Reviewer Status', points: 750, icon: '✅' },
    { id: '5', name: 'Priority Support', points: 600, icon: '🎧' }
  ];

  const currentLevel = user.level;
  const nextLevel = currentLevel === 'bronze' ? 'silver' : 
                   currentLevel === 'silver' ? 'gold' : 
                   currentLevel === 'gold' ? 'expert' : 'expert';
  
  const levelProgress = currentLevel === 'bronze' ? (user.trustScore - 40) / 20 * 100 :
                       currentLevel === 'silver' ? (user.trustScore - 60) / 20 * 100 :
                       currentLevel === 'gold' ? (user.trustScore - 80) / 10 * 100 : 100;

  const totalTrustPoints = user.proofContributions * 10 + user.trustScore * 5;

  return (
    <div className="space-y-6">
      {/* Level Progress */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Level Progress</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="font-medium text-gray-900">Current Level: {currentLevel.toUpperCase()}</span>
            <span className="text-sm text-gray-600">Next: {nextLevel.toUpperCase()}</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div 
              className="bg-gradient-to-r from-blue-500 to-purple-600 h-3 rounded-full transition-all duration-500"
              style={{ width: `${Math.min(levelProgress, 100)}%` }}
            />
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900">{totalTrustPoints}</div>
            <div className="text-sm text-gray-600">Total Trust Points</div>
          </div>
        </div>
      </div>

      {/* Achievements */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Achievements</h3>
        <div className="space-y-3">
          {achievements.map((achievement) => (
            <div 
              key={achievement.id}
              className={`p-4 rounded-lg border-2 ${
                achievement.unlocked 
                  ? 'border-green-200 bg-green-50' 
                  : 'border-gray-200 bg-gray-50'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className={`text-2xl ${achievement.unlocked ? '' : 'grayscale opacity-50'}`}>
                  {achievement.icon}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className={`font-medium ${achievement.unlocked ? 'text-gray-900' : 'text-gray-500'}`}>
                      {achievement.title}
                    </h4>
                    {achievement.unlocked && (
                      <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                        Unlocked
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{achievement.description}</p>
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-gray-600">Progress</span>
                      <span className="font-medium">
                        {achievement.progress}/{achievement.maxProgress}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full transition-all duration-300 ${
                          achievement.unlocked ? 'bg-green-500' : 'bg-blue-500'
                        }`}
                        style={{ width: `${(achievement.progress / achievement.maxProgress) * 100}%` }}
                      />
                    </div>
                  </div>
                  <div className="mt-2 text-xs text-gray-600">
                    Reward: {achievement.reward}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Rewards Store */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Rewards Store</h3>
          <button
            onClick={() => setShowRewards(!showRewards)}
            className="text-blue-600 hover:text-blue-700 text-sm font-medium"
          >
            {showRewards ? 'Hide' : 'Show'} Rewards
          </button>
        </div>
        
        {showRewards && (
          <div className="space-y-3">
            <div className="text-center mb-4">
              <div className="text-lg font-bold text-gray-900">{totalTrustPoints} Points Available</div>
            </div>
            {rewards.map((reward) => (
              <div key={reward.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="text-xl">{reward.icon}</div>
                  <div>
                    <div className="font-medium text-gray-900">{reward.name}</div>
                  </div>
                </div>
                <button
                  className={`px-4 py-2 rounded-lg text-sm font-medium ${
                    totalTrustPoints >= reward.points
                      ? 'bg-blue-600 text-white hover:bg-blue-700'
                      : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  }`}
                  disabled={totalTrustPoints < reward.points}
                >
                  {reward.points} Points
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Leaderboard Preview */}
      <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">🏆 Weekly Leaderboard</h3>
        <div className="space-y-2">
          {[
            { rank: 1, name: 'Alex Kim', points: 2450, change: 'up' },
            { rank: 2, name: 'Sarah Chen', points: 2380, change: 'up' },
            { rank: 3, name: 'Mike Johnson', points: 2290, change: 'down' },
            { rank: 4, name: 'You', points: totalTrustPoints, change: 'same', highlight: true }
          ].map((entry) => (
            <div 
              key={entry.rank}
              className={`flex items-center justify-between p-3 rounded-lg ${
                entry.highlight ? 'bg-white border-2 border-blue-500' : 'bg-white/70'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                  entry.rank === 1 ? 'bg-yellow-500 text-white' :
                  entry.rank === 2 ? 'bg-gray-400 text-white' :
                  entry.rank === 3 ? 'bg-orange-600 text-white' :
                  'bg-gray-200 text-gray-700'
                }`}>
                  {entry.rank}
                </div>
                <div>
                  <div className="font-medium text-gray-900">{entry.name}</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-gray-900">{entry.points}</span>
                {entry.change === 'up' && <span className="text-green-600">↑</span>}
                {entry.change === 'down' && <span className="text-red-600">↓</span>}
                {entry.change === 'same' && <span className="text-gray-400">—</span>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
