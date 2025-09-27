import React, { useState } from 'react';
import { Vote, Plus, CheckCircle, Clock } from 'lucide-react';

const mockProposals = [
  {
    id: 1,
    title: "Add Ocean Cleanup Foundation",
    description: "Proposal to add Ocean Cleanup Foundation to our verified charity list for environmental impact draws",
    proposer: "0x1234...5678",
    votesFor: 1234,
    votesAgainst: 89,
    totalVotes: 1323,
    status: "active",
    endTime: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000)
  },
  {
    id: 2,
    title: "Increase Platform Fee to 3%",
    description: "Proposal to increase platform fee from 2% to 3% to fund additional security audits and platform improvements",
    proposer: "0x9876...4321",
    votesFor: 567,
    votesAgainst: 1890,
    totalVotes: 2457,
    status: "rejected",
    endTime: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000)
  }
];

const GovernancePanel = () => {
  const [showProposalForm, setShowProposalForm] = useState(false);
  const [newProposal, setNewProposal] = useState({ title: '', description: '', charity: '' });

  const handleVote = (proposalId, support) => {
    console.log(`Voting ${support ? 'for' : 'against'} proposal ${proposalId}`);
    // In a real app, this would interact with the DAO smart contract
  };

  const handleSubmitProposal = (e) => {
    e.preventDefault();
    console.log('Submitting proposal:', newProposal);
    setNewProposal({ title: '', description: '', charity: '' });
    setShowProposalForm(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-textPrimary">DAO Governance</h2>
          <p className="text-textSecondary">Vote on charity additions and platform decisions</p>
        </div>
        <button
          onClick={() => setShowProposalForm(true)}
          className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg hover:bg-opacity-90 transition-colors"
        >
          <Plus size={16} />
          New Proposal
        </button>
      </div>

      {/* Governance Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-surface rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-primary">12</div>
          <div className="text-sm text-textSecondary">Active Proposals</div>
        </div>
        <div className="bg-surface rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-primary">5,432</div>
          <div className="text-sm text-textSecondary">Total Voters</div>
        </div>
        <div className="bg-surface rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-primary">89.2%</div>
          <div className="text-sm text-textSecondary">Participation Rate</div>
        </div>
      </div>

      {/* New Proposal Form */}
      {showProposalForm && (
        <div className="bg-surface rounded-lg p-6">
          <h3 className="text-lg font-semibold text-textPrimary mb-4">Create New Proposal</h3>
          <form onSubmit={handleSubmitProposal} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-textSecondary mb-2">Title</label>
              <input
                type="text"
                value={newProposal.title}
                onChange={(e) => setNewProposal(prev => ({ ...prev, title: e.target.value }))}
                className="w-full bg-bg border border-textSecondary/20 rounded-lg px-3 py-2 text-textPrimary focus:border-primary focus:outline-none"
                placeholder="Proposal title..."
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-textSecondary mb-2">Description</label>
              <textarea
                value={newProposal.description}
                onChange={(e) => setNewProposal(prev => ({ ...prev, description: e.target.value }))}
                className="w-full bg-bg border border-textSecondary/20 rounded-lg px-3 py-2 text-textPrimary focus:border-primary focus:outline-none h-24 resize-none"
                placeholder="Detailed description of the proposal..."
                required
              />
            </div>
            <div className="flex gap-3">
              <button
                type="submit"
                className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-opacity-90 transition-colors"
              >
                Submit Proposal
              </button>
              <button
                type="button"
                onClick={() => setShowProposalForm(false)}
                className="bg-surface border border-textSecondary/20 text-textSecondary px-4 py-2 rounded-lg hover:bg-bg transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Proposals List */}
      <div className="space-y-4">
        {mockProposals.map(proposal => (
          <div key={proposal.id} className="bg-surface rounded-lg p-6">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-lg font-semibold text-textPrimary">{proposal.title}</h3>
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    proposal.status === 'active' 
                      ? 'bg-primary/20 text-primary' 
                      : proposal.status === 'rejected'
                      ? 'bg-red-500/20 text-red-400'
                      : 'bg-green-500/20 text-green-400'
                  }`}>
                    {proposal.status === 'active' && <Clock size={10} className="inline mr-1" />}
                    {proposal.status === 'rejected' && <Vote size={10} className="inline mr-1" />}
                    {proposal.status === 'passed' && <CheckCircle size={10} className="inline mr-1" />}
                    {proposal.status}
                  </span>
                </div>
                <p className="text-textSecondary text-sm mb-2">{proposal.description}</p>
                <p className="text-xs text-textSecondary">Proposed by {proposal.proposer}</p>
              </div>
            </div>

            {/* Voting Stats */}
            <div className="mb-4">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-textSecondary">Votes</span>
                <span className="text-textPrimary">{proposal.totalVotes} total</span>
              </div>
              <div className="w-full bg-bg rounded-full h-2 mb-2">
                <div 
                  className="bg-green-500 h-2 rounded-l-full"
                  style={{ width: `${(proposal.votesFor / proposal.totalVotes) * 100}%` }}
                />
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-green-400">For: {proposal.votesFor}</span>
                <span className="text-red-400">Against: {proposal.votesAgainst}</span>
              </div>
            </div>

            {/* Voting Buttons */}
            {proposal.status === 'active' && (
              <div className="flex gap-3">
                <button
                  onClick={() => handleVote(proposal.id, true)}
                  className="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition-colors"
                >
                  Vote For
                </button>
                <button
                  onClick={() => handleVote(proposal.id, false)}
                  className="flex-1 bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition-colors"
                >
                  Vote Against
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default GovernancePanel;