/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import MembershipApplication from './pages/MembershipApplication';
import CompanyProfile from './pages/CompanyProfile';
import PrivacyPolicy from './pages/PrivacyPolicy';
import Terms from './pages/Terms';

import Admin from './pages/admin/Admin';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/membership-application" element={<MembershipApplication />} />
        <Route path="/company-profile" element={<CompanyProfile />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/admin/*" element={<Admin />} />
      </Routes>
    </Router>
  );
}
