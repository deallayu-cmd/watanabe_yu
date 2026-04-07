/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import MembershipApplication from './pages/MembershipApplication';
import CompanyProfile from './pages/CompanyProfile';
import PrivacyPolicy from './pages/PrivacyPolicy';
import CoatingDetails from './pages/CoatingDetails';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/membership-application" element={<MembershipApplication />} />
        <Route path="/company-profile" element={<CompanyProfile />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/coating-details" element={<CoatingDetails />} />
      </Routes>
    </Router>
  );
}
