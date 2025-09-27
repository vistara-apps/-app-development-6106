import React, { useState, useEffect } from 'react';
import { Clock, Users, Trophy, Heart } from 'lucide-react';

const DrawCard = ({ draw, onPurchaseTicket }) => {
  const [timeLeft, setTimeLeft] = useState('');
  const [purchasing, setPurchasing] = useState(false);

  useEffect(() => {
    const updateTimer = () => {
      const now = new Date().getTime();
      const end = new Date(draw.endTime).getTime();
      const distance = end - now;

      if (distance > 0) {
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        
        setTimeLeft(`${days}d ${hours}h ${minutes}m`);
      } else {
        setTimeLeft('Ended');
      }
    };

    updateTimer();
    const timer = setInterval(updateTimer, 60000);
    return () => clearInterval(timer);
  }, [draw.endTime]);

  const progressPercentage = (draw.soldTickets / draw.totalTickets) * 100;

  const handlePurchase = async () => {
    setPurchasing(true);
    try {
      await onPurchaseTicket(draw.id);
    } finally {
      setPurchasing(false);
    }
  };

  return (
    <div className="bg-surface rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
            <Heart className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-textPrimary">{draw.title}</h3>
            <p className="text-sm text-textSecondary">{draw.charity}</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-sm text-textSecondary">Prize Pool</div>
          <div className="text-lg font-bold text-primary">{draw.prizePool} ETH</div>
        </div>
      </div>

      <p className="text-textSecondary mb-4 text-sm leading-relaxed">{draw.description}</p>

      {/* Progress Bar */}
      <div className="mb-4">
        <div className="flex justify-between text-sm mb-2">
          <span className="text-textSecondary">Progress</span>
          <span className="text-textPrimary">{draw.soldTickets}/{draw.totalTickets} tickets</span>
        </div>
        <div className="w-full bg-bg rounded-full h-2">
          <div 
            className="bg-gradient-to-r from-primary to-accent h-2 rounded-full transition-all duration-300"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-4">
        <div className="text-center">
          <div className="flex items-center justify-center gap-1 text-textSecondary mb-1">
            <Clock size={14} />
            <span className="text-xs">Time Left</span>
          </div>
          <div className="text-sm font-semibold text-textPrimary">{timeLeft}</div>
        </div>
        <div className="text-center">
          <div className="flex items-center justify-center gap-1 text-textSecondary mb-1">
            <Users size={14} />
            <span className="text-xs">Participants</span>
          </div>
          <div className="text-sm font-semibold text-textPrimary">{draw.soldTickets}</div>
        </div>
        <div className="text-center">
          <div className="flex items-center justify-center gap-1 text-textSecondary mb-1">
            <Trophy size={14} />
            <span className="text-xs">Ticket Price</span>
          </div>
          <div className="text-sm font-semibold text-textPrimary">{draw.ticketPrice} ETH</div>
        </div>
      </div>

      <button
        onClick={handlePurchase}
        disabled={purchasing || timeLeft === 'Ended'}
        className="w-full bg-gradient-to-r from-primary to-accent text-white py-3 rounded-lg font-semibold transition-all hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {purchasing ? 'Processing...' : `Buy Ticket (${draw.ticketPrice} ETH)`}
      </button>
    </div>
  );
};

export default DrawCard;