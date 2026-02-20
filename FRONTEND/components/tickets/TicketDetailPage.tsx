import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { api } from '../../services/api';
import { Ticket, Role } from '../../types';
import Spinner from '../common/Spinner';
import { useAuth } from '../../hooks/useAuth';
import Button from '../common/Button';

const DetailItem = ({ label, children }) => (
  <div className="py-4 border-b border-slate-700/50 last:border-none sm:grid sm:grid-cols-3 sm:gap-4">
    <dt className="text-sm font-medium text-slate-400 tracking-wide">
      {label}
    </dt>
    <dd className="mt-1 text-sm text-white sm:mt-0 sm:col-span-2">
      {children}
    </dd>
  </div>
);

const Badge = ({
  text,
  color = 'bg-slate-700/60 text-slate-300 ring-1 ring-slate-600/40',
}) => (
  <span
    className={`inline-flex items-center px-3 py-1 text-xs font-semibold rounded-full backdrop-blur-sm ${color}`}
  >
    {text}
  </span>
);

const StatusBadge = ({ status }) => {
  const colors = {
    OPEN: 'bg-blue-500/10 text-blue-300 ring-1 ring-blue-500/30',
    IN_PROGRESS: 'bg-purple-500/10 text-purple-300 ring-1 ring-purple-500/30',
    RESOLVED: 'bg-gray-500/10 text-gray-300 ring-1 ring-gray-500/30',
    CLOSED: 'bg-gray-600/10 text-gray-400 ring-1 ring-gray-600/30',
  };
  return <Badge text={status.replace('_', ' ')} color={colors[status]} />;
};

const PriorityBadge = ({ priority }) => {
  if (!priority) return <Badge text="Not Set" />;
  const colors = {
    LOW: 'bg-green-500/10 text-green-300 ring-1 ring-green-500/30',
    MEDIUM: 'bg-yellow-500/10 text-yellow-300 ring-1 ring-yellow-500/30',
    HIGH: 'bg-orange-500/10 text-orange-300 ring-1 ring-orange-500/30',
    URGENT: 'bg-red-500/10 text-red-300 ring-1 ring-red-500/30',
  };
  return <Badge text={priority} color={colors[priority]} />;
};

const TicketDetailPage = () => {
  const { id } = useParams();
  const { user } = useAuth();

  const [ticket, setTicket] = useState<Ticket | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [editMode, setEditMode] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('');
  const [moderatorMessage, setModeratorMessage] = useState('');
  const [assignedToId, setAssignedToId] = useState<string | null>(null);
  const [users, setUsers] = useState<any[]>([]);

  const isAdmin = user?.role === Role.ADMIN;
  const isModerator = user?.role === Role.MODERATOR;

  useEffect(() => {
    if (!id) {
      setError('Invalid ticket ID.');
      setIsLoading(false);
      return;
    }

    const fetchTicket = async () => {
      try {
        setIsLoading(true);
        const fetchedTicket = await api.getTicketById(id);
        setTicket(fetchedTicket);
        setTitle(fetchedTicket.title);
        setDescription(fetchedTicket.description);
        setStatus(fetchedTicket.status);
        setModeratorMessage(fetchedTicket.moderatorMessage || '');
        setAssignedToId(fetchedTicket.assignedTo?._id || null);
      } catch (err: any) {
        setError(err.message || 'Failed to fetch ticket details.');
      } finally {
        setIsLoading(false);
      }
    };

    fetchTicket();

    if (isAdmin) {
      api.getAllUsers().then(setUsers);
    }
  }, [id]);

  const handleSave = async () => {
    try {
      if (!ticket) return;
      let updated = ticket;

      if (isAdmin) {
        updated = await api.updateTicket(ticket._id, {
          title,
          description,
          assignedTo: assignedToId,
        });
      }

      let updatedStatusTicket = updated;
      if (isAdmin || isModerator) {
        updatedStatusTicket = await api.updateTicketStatus(ticket._id, {
          status,
          moderatorMessage,
        });
      }

      setTicket(updatedStatusTicket);
      setEditMode(false);
    } catch (err) {
      console.error('Error updating ticket:', err);
    }
  };

  if (isLoading)
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
        <Spinner />
      </div>
    );

  if (error)
    return (
      <div className="text-center text-red-400 bg-red-500/10 border border-red-500/30 rounded-lg p-6 max-w-md mx-auto mt-10">
        {error}
      </div>
    );

  if (!ticket)
    return (
      <div className="text-center text-slate-400 mt-10">
        Ticket not found.
      </div>
    );

  const assignedTo = ticket.assignedTo?.name || 'Unassigned';

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="bg-slate-800/80 backdrop-blur-xl border border-slate-700/50 shadow-2xl rounded-2xl overflow-hidden">

        {/* Header */}
        <div className="px-8 py-6 border-b border-slate-700/50 flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-white tracking-tight">
              {ticket.title}
            </h1>
            <p className="text-sm text-slate-400 mt-2">
              Created on {new Date(ticket.createdAt).toLocaleString()}
            </p>
          </div>

          {(isAdmin || isModerator) && (
            <Button onClick={() => setEditMode(true)}>
              Edit
            </Button>
          )}
        </div>

        {/* Body */}
        <div className="p-8 grid grid-cols-1 lg:grid-cols-3 gap-10">

          {/* Left */}
          <div className="lg:col-span-2 space-y-10">

            <div>
              <h2 className="text-lg font-semibold text-sky-400 mb-3">
                Description
              </h2>
              <p className="text-slate-300 whitespace-pre-wrap leading-relaxed">
                {ticket.description}
              </p>
            </div>

            {ticket.aiNotes && (
              <div>
                <h2 className="text-lg font-semibold text-sky-400 mb-3">
                  AI Generated Notes
                </h2>
                <div className="bg-slate-900/50 p-5 rounded-xl border border-slate-700/50 text-slate-300">
                  {ticket.aiNotes}
                </div>
              </div>
            )}

            {ticket.helpfulNotes && (
              <div>
                <h2 className="text-lg font-semibold text-sky-400 mb-3">
                  Helpful Notes
                </h2>
                <div className="bg-slate-900/50 p-5 rounded-xl border border-slate-700/50 text-slate-300">
                  {ticket.helpfulNotes}
                </div>
              </div>
            )}

            {ticket.moderatorMessage && (
              <div>
                <h2 className="text-lg font-semibold text-sky-400 mb-3">
                  Message from Moderator
                </h2>
                <div className="bg-slate-900/50 p-5 rounded-xl border border-slate-700/50 text-slate-300">
                  {ticket.moderatorMessage}
                </div>
              </div>
            )}
          </div>

          {/* Right */}
          <div>
            <h2 className="text-lg font-semibold text-sky-400 mb-4">
              Details
            </h2>

            <div className="bg-slate-900/40 rounded-xl border border-slate-700/50 px-6 py-4">
              <DetailItem label="Status">
                <StatusBadge status={ticket.status} />
              </DetailItem>

              <DetailItem label="Priority">
                <PriorityBadge priority={ticket.priority} />
              </DetailItem>

              <DetailItem label="Assigned To">
                <Badge text={assignedTo} />
              </DetailItem>

              <DetailItem label="Required Skills">
                {ticket.relatedSkills?.length ? (
                  <div className="flex flex-wrap gap-2">
                    {ticket.relatedSkills.map(skill => (
                      <Badge key={skill} text={skill} />
                    ))}
                  </div>
                ) : (
                  <Badge text="Not specified" />
                )}
              </DetailItem>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default TicketDetailPage;