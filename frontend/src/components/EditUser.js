import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api';

export default function EditUser() {
  const { id } = useParams();
  const [form, setForm] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/users/' + id).then(r => setForm(r.data)).catch(e => {
      alert('User not found'); navigate('/');
    });
  }, [id]);

  function update(path, value) {
    const copy = JSON.parse(JSON.stringify(form));
    const keys = path.split('.');
    let cur = copy;
    for (let i=0;i<keys.length-1;i++) cur = cur[keys[i]];
    cur[keys[keys.length-1]] = value;
    setForm(copy);
  }

  async function submit(e) {
    e.preventDefault();
    try {
      await api.put('/users/' + id, form);
      alert('Updated');
      navigate('/');
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.error || 'Update failed');
    }
  }

  if (!form) return <p>Loading...</p>;
  return (
    <div>
      <h2>Edit User</h2>
      <form onSubmit={submit}>
        <input value={form.name || ''} onChange={e => update('name', e.target.value)} placeholder="Name" required />
        <input value={form.email || ''} onChange={e => update('email', e.target.value)} placeholder="Email" required />
        <input value={form.phone || ''} onChange={e => update('phone', e.target.value)} placeholder="Phone" />
        <input value={form.company || ''} onChange={e => update('company', e.target.value)} placeholder="Company" />
        <input value={form.address?.street || ''} onChange={e => update('address.street', e.target.value)} placeholder="Street" />
        <input value={form.address?.city || ''} onChange={e => update('address.city', e.target.value)} placeholder="City" required />
        <input value={form.address?.zipcode || ''} onChange={e => update('address.zipcode', e.target.value)} placeholder="Zipcode" />
        <input value={form.address?.geo?.lat || ''} onChange={e => update('address.geo.lat', e.target.value)} placeholder="Lat" />
        <input value={form.address?.geo?.lng || ''} onChange={e => update('address.geo.lng', e.target.value)} placeholder="Lng" />
        <div><button className="btn" type="submit">Save</button></div>
      </form>
    </div>
  );
}
