/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { HashRouter as Router } from 'react-router-dom';
import AppRoutes from './routes/AppRoutes';
import { initializeStorage } from './utils/storage';
import { useEffect } from 'react';

export default function App() {
  // Prime local storage mocks on application build loader
  useEffect(() => {
    initializeStorage();
  }, []);

  return (
    <Router>
      <AppRoutes />
    </Router>
  );
}

