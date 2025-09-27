import React from 'react';
import { CheckCircle, TrendingUp, Target } from 'lucide-react';

const CharityCard = ({ charity }) => {
  return (
    <div className="bg-surface rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow">
      <div className="flex items-start gap-4 mb-4">
        <div className="text-4xl">{charity.logoUrl}</div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="text-lg font-semibold text-textPrimary">{charity.name}</h3>
            {charity.verified && (
              <CheckCircle className="w-5 h-5 text-green-500" />
            )}
          </div>
          <p className="text-textSecondary text-sm">{charity.description}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="bg-bg rounded-lg p-3 text-center">
          <div className="flex items-center justify-center gap-1 text-textSecondary mb-1">
            <TrendingUp size={14} />
            <span className="text-xs">Total Raised</span>
          </div>
          <div className="text-lg font-bold text-primary">{charity.totalRaised} ETH</div>
        </div>
        <div className="bg-bg rounded-lg p-3 text-center">
          <div className="flex items-center justify-center gap-1 text-textSecondary mb-1">
            <Target size={14} />
            <span className="text-xs">Projects</span>
          </div>
          <div className="text-lg font-bold text-textPrimary">{charity.projectsSupported}</div>
        </div>
      </div>

      <button className="w-full bg-surface border border-primary text-primary py-2 rounded-lg font-semibold transition-all hover:bg-primary hover:text-white">
        View Details
      </button>
    </div>
  );
};

export default CharityCard;