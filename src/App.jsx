import React, { useState, useEffect, useRef } from 'react'
import { BrowserRouter, Link } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';

import AppRoutes from './routes/AppRoutes';

import './App.css'

function App() {

  return (
    <>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
      <Analytics />
    </>
  );
}

export default App
