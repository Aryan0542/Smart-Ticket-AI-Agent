import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../../services/api';
import Button from '../common/Button';
import Input from '../common/Input';

const CreateTicketPage: React.FC = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    try {
      await api.createTicket({ title, description });
      navigate('/');
    } catch (err: any) {
      setError(err.message || 'Failed to create ticket. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] px-4 sm:px-6 lg:px-8 py-10">
      <div className="max-w-2xl mx-auto">

        {/* Card */}
        <div className="bg-slate-800/80 backdrop-blur-xl border border-slate-700/50 rounded-2xl shadow-2xl p-10 transition-all duration-300">

          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-white tracking-tight">
              Create New Ticket
            </h1>
            <p className="mt-2 text-sm text-slate-400">
              Describe your issue clearly so our team can assist you faster.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">

            {error && (
              <div className="p-4 bg-red-500/10 border border-red-500/30 text-red-300 rounded-lg text-sm">
                {error}
              </div>
            )}

            <Input
              id="title"
              name="title"
              type="text"
              required
              label="Subject"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Cannot reset my password"
            />

            <div>
              <label
                htmlFor="description"
                className="block text-sm font-medium text-slate-300 mb-2 tracking-wide"
              >
                Description
              </label>

              <textarea
                id="description"
                name="description"
                rows={6}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Please provide as much detail as possible..."
                className="
                  w-full px-4 py-3
                  bg-slate-700/70
                  border border-slate-600/60
                  rounded-lg
                  text-slate-100
                  placeholder-slate-400
                  shadow-sm
                  transition-all duration-200
                  focus:outline-none
                  focus:ring-2 focus:ring-sky-500/70
                  focus:border-sky-500
                  focus:bg-slate-700
                  hover:border-slate-500
                  sm:text-sm
                "
              />
            </div>

            {/* Footer Actions */}
            <div className="flex justify-end pt-2">
              <Button type="submit" isLoading={isLoading} size="lg">
                Submit Ticket
              </Button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateTicketPage;