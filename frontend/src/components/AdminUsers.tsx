import React, { useState, useEffect } from 'react';
import apiClient from '../api/client';
import '../pages/Pages.css';

interface User {
  id: number;
  email: string;
  name: string;
  phone: string;
  address: string;
  role: string;
  is_active: boolean;
  created_at: string;
}

interface ShowToastProps {
  showToast: (message: string, type: string) => void;
}

export default function AdminUsers({ showToast }: ShowToastProps) {
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      setIsLoading(true);
      const response = await apiClient.get('/api/users?limit=100');
      setUsers(response.data);
    } catch (error) {
      showToast('Failed to load users', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <h2 style={{ marginBottom: '1.5rem' }}>Customers Management</h2>

      {isLoading ? (
        <div>Loading...</div>
      ) : users.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '2rem' }}>No users found</div>
      ) : (
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Role</th>
                <th>Joined</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td>#{user.id}</td>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.phone}</td>
                  <td style={{ textTransform: 'capitalize' }}>
                    <span
                      style={{
                        display: 'inline-block',
                        padding: '0.25rem 0.75rem',
                        borderRadius: '4px',
                        backgroundColor: user.role === 'admin' ? '#fff3cd' : '#e3f2fd',
                        color: user.role === 'admin' ? '#856404' : '#1976d2',
                        fontSize: '0.85rem',
                      }}
                    >
                      {user.role}
                    </span>
                  </td>
                  <td>{new Date(user.created_at).toLocaleDateString()}</td>
                  <td>
                    <span
                      style={{
                        display: 'inline-block',
                        padding: '0.25rem 0.75rem',
                        borderRadius: '4px',
                        backgroundColor: user.is_active ? '#d4edda' : '#f8d7da',
                        color: user.is_active ? '#155724' : '#721c24',
                        fontSize: '0.85rem',
                      }}
                    >
                      {user.is_active ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
