import './App.scss';

import { Routes, Route, Navigate } from 'react-router-dom';
import Button from 'react-bootstrap/Button';

import { BaseLayout, PrivateLayout } from './components/Layouts';
import LogIn from './components/LogIn';
import ForgotPassword from './components/ForgotPassword';
import PlantsDashboard from './components/PlantsDashboard';
import PlantsReviews from './components/PlantsReviews';
import AdditivesDashboard from './components/AdditivesDashboard';
import AdditivesReviews from './components/AdditivesReviews';
import NotFound from './components/NotFound';

const WorkingRoute = () => (
  <>
    Working Route{' '}
    <Button variant="link" href="/asas">
      Primary
    </Button>
  </>
);

const App = () => (
  <Routes>
    <Route element={<BaseLayout />}>
      <Route path="/login" element={<WorkingRoute />} />
      <Route path="/login" element={<LogIn />} />
      <Route path="/forgotPassword" element={<ForgotPassword />} />
      <Route element={<PrivateLayout />}>
        <Route path="/" element={<Navigate to="/plants-dashboard" replace />} />
        <Route path="/plants-dashboard" element={<PlantsDashboard />} />
        <Route path="/plants-reviews" element={<PlantsReviews />} />
        <Route path="/additives-dashboard" element={<AdditivesDashboard />} />
        <Route path="/additives-reviews" element={<AdditivesReviews />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Route>
  </Routes>
);

export default App;
