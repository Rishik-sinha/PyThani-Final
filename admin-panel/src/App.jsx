import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { SignedIn, SignedOut } from '@clerk/clerk-react';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Orders from './pages/Orders';
import LoginPage from './pages/LoginPage';

function App() {
  return (
    <>
      {/* Show Login Page when user is NOT signed in */}
      <SignedOut>
        <LoginPage />
      </SignedOut>

      {/* Show Admin Panel when user IS signed in */}
      <SignedIn>
        <div style={{ display: 'flex' }}>
          <Sidebar />
          <div style={{ flex: 1 }}>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/orders" element={<Orders />} />
            </Routes>
          </div>
        </div>
      </SignedIn>
    </>
  );
}

export default App;