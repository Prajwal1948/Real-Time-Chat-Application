// import React from 'react';
// import { createRoot } from 'react-dom/client';
// import App from './App';
// import './index.css';

// createRoot(document.getElementById('root')).render(<App />);

import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
// import './index.css';

// Instead of 'root', target your desired element
const container = document.getElementById('app'); 
const root = createRoot(container);
root.render(<App />);
