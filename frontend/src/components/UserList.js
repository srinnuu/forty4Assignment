import React, { useEffect, useState } from 'react';
import api from '../api';
import { Link, useNavigate } from 'react-router-dom';

export default function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchUsers();
  }, []);

  async function fetchUsers() {
    try {
      const res = await api.get('/users');
      setUsers(res.data);
    } catch (err) {
      console.error(err);
      alert('Failed to fetch users');
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm('Delete this user?')) return;
    try {
      await api.delete('/users/' + id);
      setUsers(u => u.filter(x => x._id !== id));
    } catch (err) {
      console.error(err);
      alert('Delete failed');
    }
  }

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      <h2>Users</h2>
      {users.length === 0 ? <p>No users yet. <Link to="/create">Create one</Link>.</p> : (
        <table>
          <thead><tr><th>Name</th><th>Email</th><th>City</th><th>Actions</th></tr></thead>
          <tbody>
            {users.map(u => (
              <tr key={u._id}>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>{u.address?.city}</td>
                <td className="actions">
                  <button className="btn" onClick={() => navigate('/users/' + u._id)}>View</button>
                  <button className="btn" onClick={() => navigate('/edit/' + u._id)}>Edit</button>
                  <button className="btn" onClick={() => handleDelete(u._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
