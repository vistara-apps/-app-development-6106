import React from 'react';
import { Calendar, Hash, ExternalLink } from 'lucide-react';

const TicketCard = ({ ticket }) => {
  const draw = {
    1: { title: "Clean Water for All", charity: "WaterAid International" },
    2: { title: "Education for Tomorrow", charity: "Global Education Fund" }
  }[ticket.drawId] || { title: "Unknown Draw", charity: "Unknown Charity" };

  return (
    <div className="bg-surface rounded-lg p-4 shadow-md border-l-4 border-primary">
      <div className="flex items-start justify-between mb-3">
        <div>
          <h4 className="font-semibold text-textPrimary">{draw.title}</h4>
          <p className="text-sm text-textSecondary">{draw.charity}</p>
        </div>
        <div className="text-right">
          <div className="text-xs text-textSecondary">Ticket #</div>
          <div className="font-mono text-sm text-primary">{ticket.ticketNumber}</div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-3">
        <div className="flex items-center gap-2 text-textSecondary text-xs">
          <Hash size={12} />
          <span>ID: {ticket.id.slice(0, 8)}...</span>
        </div>
        <div className="flex items-center gap-2 text-textSecondary text-xs">
          <Calendar size={12} />
          <span>{ticket.purchaseTime.toLocaleDateString()}</span>
        </div>
      </div>

      <button className="w-full flex items-center justify-center gap-2 text-xs text-primary hover:text-accent transition-colors">
        <ExternalLink size={12} />
        View NFT
      </button>
    </div>
  );
};

export default TicketCard;