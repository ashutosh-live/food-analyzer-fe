import 'react-responsive-carousel/lib/styles/carousel.min.css';
import 'react-toastify/dist/ReactToastify.css';
import './App.scss';

import { Routes, Route, Navigate } from 'react-router-dom';

import { AdminLayout, BaseLayout, PrivateLayout } from './components/Layouts';
import LogIn from './components/User/LogIn';
import ForgotPassword from './components/User/ForgotPassword';
import NotFound from './components/NotFound';
import PlantsDashboard from './components/Plant';
import PlantWrapper from './components/Plant/PlantWrapper';
import AdditivesDashboard from './components/Additive';
import AdditiveWrapper from './components/Additive/AdditiveWrapper';
import VerifyOtp from './components/User/VerifyOtp';
import UsersList from './components/User';
import UserWrapper from './components/User/UserWrapper';
import ChangeProfilePassword from './components/User/ChangeProfilePassword';

const App = () => (
  <Routes>
    <Route element={<BaseLayout />}>
      <Route path="/login" element={<LogIn />} />
      <Route path="/forgotPassword" element={<ForgotPassword />} />
      <Route path="/verifyotp" element={<VerifyOtp />} />
      <Route element={<PrivateLayout />}>
        <Route path="/" element={<Navigate to="/plants" replace />} />
        <Route path="/plants/:plantId" element={<PlantWrapper />} />
        <Route path="/plants" element={<PlantsDashboard />} />
        <Route path="/additives/:additiveId" element={<AdditiveWrapper />} />
        <Route path="/additives" element={<AdditivesDashboard />} />
        <Route path="/profile" element={<UserWrapper />} />
        <Route path="/change-password" element={<ChangeProfilePassword />} />
        <Route path="/users/:userId" element={<UserWrapper />} />
        <Route path="*" element={<NotFound />} />
        <Route element={<AdminLayout />}>
          <Route path="/users" element={<UsersList />} />
          <Route path="/users/:userId" element={<UserWrapper />} />
          <Route path="/users/add-user" element={<UserWrapper />} />
        </Route>
      </Route>
    </Route>
  </Routes>
);

export default App;
