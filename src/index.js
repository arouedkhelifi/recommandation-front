import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

import 'boosted/dist/css/boosted.min.css';
import 'boosted/dist/css/orange-helvetica.min.css';
import 'boosted/dist/js/boosted.bundle.min.js';


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
