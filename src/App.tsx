import './App.scss';

import { Routes, Route, Navigate } from 'react-router-dom';

import { BaseLayout, PrivateLayout } from './components/Layouts';
import LogIn from './components/LogIn';
import ForgotPassword from './components/ForgotPassword';
import PlantsDashboard from './components/PlantsDashboard';
import AdditivesDashboard from './components/AdditivesDashboard';
import NotFound from './components/NotFound';
import Profile from './components/Profile';
import PlantDetail from './components/PlantDetail';

const App = () => (
  <Routes>
    <Route element={<BaseLayout />}>
      <Route path="/login" element={<LogIn />} />
      <Route path="/forgotPassword" element={<ForgotPassword />} />
      <Route element={<PrivateLayout />}>
        <Route path="/" element={<Navigate to="/plants-dashboard" replace />} />
        <Route path="/plants-dashboard" element={<PlantsDashboard />} />
        <Route path="/plants-detail" element={<PlantDetail />} />
        <Route path="/additives-dashboard" element={<AdditivesDashboard />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Route>
  </Routes>
);

export default App;
