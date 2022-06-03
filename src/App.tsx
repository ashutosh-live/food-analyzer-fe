import 'react-responsive-carousel/lib/styles/carousel.min.css'; // requires a loader
import 'react-toastify/dist/ReactToastify.css';
import './App.scss';

import { Routes, Route, Navigate } from 'react-router-dom';

import { BaseLayout, PrivateLayout } from './components/Layouts';
import LogIn from './components/LogIn';
import ForgotPassword from './components/ForgotPassword';
import PlantsDashboard from './components/Plant/PlantsDashboard';
import AdditivesDashboard from './components/AdditivesDashboard';
import NotFound from './components/NotFound';
import Profile from './components/Profile';
import PlantDetail from './components/Plant/index';

const App = () => (
  <Routes>
    <Route element={<BaseLayout />}>
      <Route path="/login" element={<LogIn />} />
      <Route path="/forgotPassword" element={<ForgotPassword />} />
      <Route element={<PrivateLayout />}>
        <Route path="/" element={<Navigate to="/plants" replace />} />
        <Route path="/plants/:plantId" element={<PlantDetail />} />
        <Route path="/plants" element={<PlantsDashboard />} />
        <Route path="/additives" element={<AdditivesDashboard />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Route>
  </Routes>
);

export default App;
