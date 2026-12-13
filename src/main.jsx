import React from 'react';
import ReactDOM from 'react-dom/client';
import { GoogleOAuthProvider } from '@react-oauth/google';
import App from './App.jsx';
import 'bootstrap/dist/css/bootstrap.min.css';
import './styles/lagzero.css';

const GOOGLE_CLIENT_ID = '314375235257-6gijjt6h4dj2rv3n064cti3fm2icjuoe.apps.googleusercontent.com';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <App />
    </GoogleOAuthProvider>
  </React.StrictMode>
);