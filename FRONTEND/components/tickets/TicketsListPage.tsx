import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../services/api';
import { Ticket } from '../../types';
import Spinner from '../common/Spinner';
import TicketCard from './TicketCard';
import Button from '../common/Button';

const TicketsListPage: React.FC = () => {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchTickets = async () => {
      try {
        setIsLoading(true);
        const fetchedTickets = await api.getTickets();
        setTickets(fetchedTickets);
      } catch (err: any) {
        setError(err.message || 'Failed to fetch tickets.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchTickets();
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <Spinner />
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-md mx-auto mt-10 text-center text-red-400 bg-red-500/10 border border-red-500/30 rounded-lg p-6">
        {error}
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-10">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight">
            My Support Tickets
          </h1>
          <p className="text-sm text-slate-400 mt-2">
            Track and manage all your submitted support requests.
          </p>
        </div>

        <Link to="/tickets/new">
          <Button size="lg">
            Create New Ticket
          </Button>
        </Link>
      </div>

      {/* Content */}
      {tickets.length === 0 ? (
        <div className="bg-slate-800/80 backdrop-blur-xl border border-slate-700/50 rounded-2xl shadow-lg py-16 text-center">
          <div className="max-w-sm mx-auto space-y-4">
            <h2 className="text-lg font-semibold text-white">
              No tickets yet
            </h2>
            <p className="text-sm text-slate-400">
              You haven’t created any support tickets. Click below to get started.
            </p>
            <Link to="/tickets/new">
              <Button>
                Create Your First Ticket
              </Button>
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {tickets.map((ticket) => (
            <TicketCard key={ticket._id} ticket={ticket} />
          ))}
        </div>
      )}
    </div>
  );
};

export default TicketsListPage;