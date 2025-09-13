import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import UserList from './components/UserList';
import UserForm from './components/UserForm';
import UserDetails from './components/UserDetails';
import EditUser from './components/EditUser';

export default function App() {
  return (
    <div className="container">
      <header>
        <h1>User Management Dashboard</h1>
        <nav>
          <Link to="/">Users</Link>
          <Link to="/create">Add User</Link>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<UserList />} />
          <Route path="/create" element={<UserForm />} />
          <Route path="/users/:id" element={<UserDetails />} />
          <Route path="/edit/:id" element={<EditUser />} />
        </Routes>
      </main>
    </div>
  );
}
