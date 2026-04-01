/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LandingPage from './pages/LandingPage';
import JobListingPage from './pages/JobListingPage';
import JobDetailsPage from './pages/JobDetailsPage';
import UserDashboardPage from './pages/UserDashboardPage';
import EmployerDashboardPage from './pages/EmployerDashboardPage';

export default function App() {
  return (
    <Router>
      <div className="flex min-h-screen flex-col bg-white font-sans text-gray-900 antialiased">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/jobs" element={<JobListingPage />} />
            <Route path="/jobs/:id" element={<JobDetailsPage />} />
            <Route path="/dashboard" element={<UserDashboardPage />} />
            <Route path="/employer" element={<EmployerDashboardPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

