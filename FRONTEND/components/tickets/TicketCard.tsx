import React from 'react';
import { Link } from 'react-router-dom';
import { Ticket, Priority, TicketStatus } from '../../types';

interface TicketCardProps {
  ticket: Ticket;
}

const PriorityBadge: React.FC<{ priority?: Priority }> = ({ priority }) => {
  if (!priority) return null;

  const colors = {
    [Priority.LOW]: 'bg-green-500/10 text-green-300 ring-1 ring-green-500/30',
    [Priority.MEDIUM]: 'bg-yellow-500/10 text-yellow-300 ring-1 ring-yellow-500/30',
    [Priority.HIGH]: 'bg-orange-500/10 text-orange-300 ring-1 ring-orange-500/30',
    [Priority.URGENT]: 'bg-red-500/10 text-red-300 ring-1 ring-red-500/30',
  };

  return (
    <span
      className={`inline-flex items-center px-3 py-1 text-xs font-semibold rounded-full capitalize backdrop-blur-sm ${colors[priority]}`}
    >
      {priority}
    </span>
  );
};

const StatusBadge: React.FC<{ status: TicketStatus }> = ({ status }) => {
  const colors = {
    [TicketStatus.OPEN]: 'bg-blue-500/10 text-blue-300 ring-1 ring-blue-500/30',
    [TicketStatus.IN_PROGRESS]: 'bg-purple-500/10 text-purple-300 ring-1 ring-purple-500/30',
    [TicketStatus.RESOLVED]: 'bg-gray-500/10 text-gray-300 ring-1 ring-gray-500/30',
    [TicketStatus.CLOSED]: 'bg-gray-600/10 text-gray-400 ring-1 ring-gray-600/30',
  };

  return (
    <span
      className={`inline-flex items-center px-3 py-1 text-xs font-semibold rounded-full capitalize backdrop-blur-sm ${colors[status]}`}
    >
      {status.replace('_', ' ')}
    </span>
  );
};

const TicketCard: React.FC<TicketCardProps> = ({ ticket }) => {
  return (
    <Link to={`/tickets/${ticket._id}`} className="block group">
      <div
        className="
          h-full flex flex-col justify-between
          bg-slate-800/80 backdrop-blur-xl
          border border-slate-700/50
          rounded-2xl
          p-6
          shadow-lg
          transition-all duration-300
          hover:shadow-2xl
          hover:border-sky-500/50
          hover:-translate-y-1
        "
      >
        {/* Top Section */}
        <div>
          <div className="flex justify-between items-start mb-3">
            <h3 className="text-lg font-semibold text-white pr-4 group-hover:text-sky-400 transition-colors">
              {ticket.title}
            </h3>
            <PriorityBadge priority={ticket.priority} />
          </div>

          <p className="text-sm text-slate-400 leading-relaxed line-clamp-2">
            {ticket.description}
          </p>
        </div>

        {/* Bottom Section */}
        <div className="flex justify-between items-center mt-6">
          <StatusBadge status={ticket.status} />

          <span className="text-xs text-slate-500">
            {new Date(ticket.createdAt).toLocaleDateString()}
          </span>
        </div>
      </div>
    </Link>
  );
};

export default TicketCard;