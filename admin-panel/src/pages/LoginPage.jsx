import React from 'react';
import { SignIn } from '@clerk/clerk-react';
import './LoginPage.css';

function LoginPage() {
  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-header">
          <h1>PyThani<span>Admin</span></h1>
          <p>Sign in to access your admin dashboard</p>
        </div>
        <SignIn 
          appearance={{
            elements: {
              rootBox: 'clerk-root',
              card: 'clerk-card',
              headerTitle: 'clerk-header-title',
              headerSubtitle: 'clerk-header-subtitle',
              formButtonPrimary: 'clerk-submit-btn',
            }
          }}
          routing="hash"
        />
      </div>
    </div>
  );
}

export default LoginPage;
