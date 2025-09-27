import React, { useState } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Heart, Users, Trophy, Vote, Clock, Wallet } from 'lucide-react';
import DrawCard from './components/DrawCard';
import CharityCard from './components/CharityCard';
import TicketCard from './components/TicketCard';
import GovernancePanel from './components/GovernancePanel';
import { usePaymentContext } from './hooks/usePaymentContext';

const mockDraws = [
  {
    id: 1,
    title: "Clean Water for All",
    description: "Help provide clean water access to remote communities worldwide",
    charity: "WaterAid International",
    ticketPrice: 0.001,
    totalTickets: 1000,
    soldTickets: 756,
    endTime: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
    prizePool: 0.756,
    status: "active"
  },
  {
    id: 2,
    title: "Education for Tomorrow",
    description: "Support building schools in underserved regions",
    charity: "Global Education Fund",
    ticketPrice: 0.002,
    totalTickets: 500,
    soldTickets: 234,
    endTime: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
    prizePool: 0.468,
    status: "active"
  }
];

const mockCharities = [
  {
    id: 1,
    name: "WaterAid International",
    description: "Providing clean water and sanitation worldwide",
    logoUrl: "🚰",
    totalRaised: 45.6,
    projectsSupported: 127,
    verified: true
  },
  {
    id: 2,
    name: "Global Education Fund",
    description: "Building schools and supporting education globally",
    logoUrl: "📚",
    totalRaised: 32.1,
    projectsSupported: 89,
    verified: true
  }
];

function App() {
  const [activeTab, setActiveTab] = useState('draws');
  const [userTickets, setUserTickets] = useState([]);
  const { createSession } = usePaymentContext();

  const handleTicketPurchase = async (drawId, quantity = 1) => {
    try {
      await createSession();
      // Simulate ticket purchase
      const newTickets = Array.from({ length: quantity }, (_, i) => ({
        id: `${drawId}-${Date.now()}-${i}`,
        drawId,
        ticketNumber: Math.floor(Math.random() * 10000),
        purchaseTime: new Date(),
        nftMetadataUrl: `https://example.com/ticket/${drawId}-${Date.now()}-${i}`
      }));
      setUserTickets(prev => [...prev, ...newTickets]);
    } catch (error) {
      console.error('Ticket purchase failed:', error);
    }
  };

  const TabButton = ({ id, children, icon: Icon }) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
        activeTab === id
          ? 'bg-primary text-white shadow-md'
          : 'text-textSecondary hover:text-textPrimary hover:bg-surface'
      }`}
    >
      <Icon size={16} />
      <span className="hidden sm:inline">{children}</span>
    </button>
  );

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="border-b border-surface">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
              <Heart className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-textPrimary">CharityChain Impact</h1>
              <p className="text-sm text-textSecondary">Fair, transparent, on-chain draws</p>
            </div>
          </div>
          
          <ConnectButton />
        </div>
      </header>

      {/* Navigation */}
      <nav className="border-b border-surface">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex gap-2 overflow-x-auto">
            <TabButton id="draws" icon={Trophy}>Active Draws</TabButton>
            <TabButton id="charities" icon={Heart}>Charities</TabButton>
            <TabButton id="tickets" icon={Wallet}>My Tickets</TabButton>
            <TabButton id="governance" icon={Vote}>Governance</TabButton>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        {activeTab === 'draws' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold text-textPrimary">Active Charity Draws</h2>
                <p className="text-textSecondary">Participate in transparent, on-chain draws for great causes</p>
              </div>
              <div className="bg-surface rounded-lg p-4 text-center">
                <div className="text-lg font-semibold text-textPrimary">Total Raised</div>
                <div className="text-2xl font-bold text-primary">1.224 ETH</div>
              </div>
            </div>
            
            <div className="grid gap-6 md:grid-cols-2">
              {mockDraws.map(draw => (
                <DrawCard 
                  key={draw.id} 
                  draw={draw} 
                  onPurchaseTicket={handleTicketPurchase}
                />
              ))}
            </div>
          </div>
        )}

        {activeTab === 'charities' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-textPrimary">Supported Charities</h2>
              <p className="text-textSecondary">Verified organizations making a real impact</p>
            </div>
            
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {mockCharities.map(charity => (
                <CharityCard key={charity.id} charity={charity} />
              ))}
            </div>
          </div>
        )}

        {activeTab === 'tickets' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-textPrimary">My Tickets</h2>
              <p className="text-textSecondary">Your NFT tickets for ongoing draws</p>
            </div>
            
            {userTickets.length === 0 ? (
              <div className="text-center py-12 bg-surface rounded-lg">
                <Wallet className="w-12 h-12 text-textSecondary mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-textPrimary mb-2">No tickets yet</h3>
                <p className="text-textSecondary mb-4">Purchase tickets from the Active Draws tab</p>
              </div>
            ) : (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {userTickets.map(ticket => (
                  <TicketCard key={ticket.id} ticket={ticket} />
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'governance' && (
          <GovernancePanel />
        )}
      </main>
    </div>
  );
}

export default App;