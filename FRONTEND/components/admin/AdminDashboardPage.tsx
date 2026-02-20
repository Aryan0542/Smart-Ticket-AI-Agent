import React, { useState, useEffect, useCallback } from 'react';
import { api } from '../../services/api';
import { User, Role } from '../../types';
import Spinner from '../common/Spinner';
import UserManagementModal from './UserManagementModal';
import Button from '../common/Button';

const RoleBadge: React.FC<{ role: Role }> = ({ role }) => {
  const colors = {
    [Role.USER]: 'bg-gray-500/10 text-gray-300 ring-1 ring-gray-500/30',
    [Role.MODERATOR]: 'bg-blue-500/10 text-blue-300 ring-1 ring-blue-500/30',
    [Role.ADMIN]: 'bg-purple-500/10 text-purple-300 ring-1 ring-purple-500/30',
  };

  return (
    <span
      className={`inline-flex items-center px-3 py-1 text-xs font-semibold rounded-full capitalize backdrop-blur-sm transition-all duration-200 ${colors[role]}`}
    >
      {role}
    </span>
  );
};

const AdminDashboardPage: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const fetchUsers = useCallback(async () => {
    try {
      setIsLoading(true);
      const fetchedUsers = await api.getAllUsers();
      setUsers(fetchedUsers);
    } catch (err: any) {
      setError(err.message || 'Failed to fetch users.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const handleEditUser = (user: User) => {
    setSelectedUser(user);
    setIsModalOpen(true);
  };

  const handleModalClose = () => {
    setIsModalOpen(false);
    setSelectedUser(null);
  };

  const handleUserUpdate = (updatedUser: User) => {
    setUsers(users.map(u => u._id === updatedUser._id ? updatedUser : u));
    handleModalClose();
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-72">
        <Spinner />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center text-red-400 bg-red-500/10 border border-red-500/30 rounded-lg p-4">
        {error}
      </div>
    );
  }

  return (
    <>
      <div className="bg-slate-800/70 backdrop-blur-xl border border-slate-700/50 shadow-2xl rounded-2xl p-8 transition-all duration-300">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-white tracking-tight">
            User Management
          </h1>
        </div>

        {/* Table */}
        <div className="overflow-x-auto rounded-xl border border-slate-700/50">
          <table className="min-w-full text-sm text-left">
            <thead className="bg-slate-900/60 text-slate-400 uppercase text-xs tracking-wider">
              <tr>
                <th className="px-6 py-4 font-semibold">Name</th>
                <th className="px-6 py-4 font-semibold">Email</th>
                <th className="px-6 py-4 font-semibold">Role</th>
                <th className="px-6 py-4 font-semibold">Skills</th>
                <th className="px-6 py-4 text-right font-semibold">
                  <span className="sr-only">Edit</span>
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-700/60 bg-slate-800/40">
              {users.map((user) => (
                <tr
                  key={user._id}
                  className="hover:bg-slate-700/40 transition-colors duration-200"
                >
                  <td className="px-6 py-5 font-medium text-white">
                    {user.name}
                  </td>

                  <td className="px-6 py-5 text-slate-300">
                    {user.email}
                  </td>

                  <td className="px-6 py-5">
                    <RoleBadge role={user.role} />
                  </td>

                  <td className="px-6 py-5">
                    <div className="flex flex-wrap gap-2">
                      {user.skills?.map(skill => (
                        <span
                          key={skill}
                          className="px-3 py-1 text-xs font-medium bg-slate-700/60 text-slate-200 rounded-md ring-1 ring-slate-600/40 hover:bg-slate-600/60 transition"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </td>

                  <td className="px-6 py-5 text-right">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleEditUser(user)}
                    >
                      Edit
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && selectedUser && (
        <UserManagementModal 
          user={selectedUser} 
          onClose={handleModalClose}
          onUpdate={handleUserUpdate}
        />
      )}
    </>
  );
};

export default AdminDashboardPage;