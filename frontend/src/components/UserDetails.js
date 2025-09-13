import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api';

export default function UserDetails() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(()=> {
    api.get('/users/' + id).then(r => setUser(r.data)).catch(e => {
      alert('Not found or error'); navigate('/');
    });
  }, [id]);

  if (!user) return <p>Loading...</p>;
  return (
    <div>
      <h2>{user.name}</h2>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Phone:</strong> {user.phone}</p>
      <p><strong>Company:</strong> {user.company}</p>
      <p><strong>Address:</strong> {user.address?.street}, {user.address?.city}, {user.address?.zipcode}</p>
      <div className="actions">
        <button className="btn" onClick={()=> navigate('/edit/' + id)}>Edit</button>
        <button className="btn" onClick={()=> navigate('/')}>Back</button>
      </div>
    </div>
  );
}
