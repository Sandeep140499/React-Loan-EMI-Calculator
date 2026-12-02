import React from 'react';
import {createRoot} from 'react-dom/client';
import LoanCalculator from './LoanCalculator.jsx';
import './style.css';
createRoot(document.getElementById('root')).render(<React.StrictMode><LoanCalculator/></React.StrictMode>);
