import React, { useState } from 'react';
import { User, Role } from '../../types';
import Button from '../common/Button';
import { api } from '../../services/api';

interface UserManagementModalProps {
  user: User;
  onClose: () => void;
  onUpdate: (user: User) => void;
}

const UserManagementModal: React.FC<UserManagementModalProps> = ({ user, onClose, onUpdate }) => {
  const [role, setRole] = useState<Role>(user.role);
  const [skills, setSkills] = useState<string>(user.skills?.join(', ') || '');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    try {
      const skillsArray = skills.split(',').map(s => s.trim()).filter(Boolean);

      const updatedUser = await api.updateUser({
        email: user.email,
        role: role,
        skills: skillsArray
      });

      onUpdate(updatedUser);
      onClose();
    } catch (err: any) {
      setError(err.message || 'Failed to update user.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 transition-opacity"
      onClick={onClose}
    >
      <div
        className="bg-slate-800/95 border border-slate-700/60 rounded-2xl shadow-2xl w-full max-w-lg m-4 transform transition-all duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        <form onSubmit={handleSubmit}>
          {/* Header Section */}
          <div className="px-8 pt-8 pb-6">
            <h2 className="text-2xl font-semibold text-white tracking-tight">
              Edit User
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              {user.name} • {user.email}
            </p>

            {error && (
              <div className="mt-5 p-4 bg-red-500/10 border border-red-500/30 text-red-300 rounded-lg text-sm">
                {error}
              </div>
            )}

            {/* Form Fields */}
            <div className="mt-6 space-y-5">
              <div>
                <label
                  htmlFor="role"
                  className="block text-sm font-medium text-slate-300 mb-2"
                >
                  Role
                </label>

                <select
                  id="role"
                  value={role}
                  onChange={(e) => setRole(e.target.value as Role)}
                  className="w-full px-4 py-2.5 bg-slate-700/70 border border-slate-600/60 rounded-lg text-slate-200 shadow-sm focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition"
                >
                  {Object.values(Role).map((r) => (
                    <option key={r} value={r} className="capitalize">
                      {r}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="skills"
                  className="block text-sm font-medium text-slate-300 mb-2"
                >
                  Skills (comma-separated)
                </label>

                <input
                  id="skills"
                  type="text"
                  value={skills}
                  onChange={(e) => setSkills(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-700/70 border border-slate-600/60 rounded-lg text-slate-200 placeholder-slate-400 shadow-sm focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition"
                  placeholder="e.g. javascript, payments, api"
                />
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="bg-slate-900/40 border-t border-slate-700/50 px-8 py-5 flex justify-end gap-3 rounded-b-2xl">
            <Button
              type="button"
              variant="secondary"
              onClick={onClose}
            >
              Cancel
            </Button>

            <Button
              type="submit"
              isLoading={isLoading}
            >
              Save Changes
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UserManagementModal;