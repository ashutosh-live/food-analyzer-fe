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
import AnimalBasedAdditivesDashboard from './components/Additive/AnimalBasedAdditivesDashboard';
import UltraProcessedAdditivesDashboard from './components/Additive/UltraProcessedAdditivesDashboard';
import AdditiveWrapper from './components/Additive/AdditiveWrapper';
import VerifyOtp from './components/User/VerifyOtp';
import UsersList from './components/User';
import Profile from './components/User/Profile';
import ChangeProfilePassword from './components/User/ChangeProfilePassword';
import ImportedData from './components/ImportedData';
import Internet from './components/Internet';
import SmartSearch from './components/SmartSearch';
import SecondarySearch from './components/SecondarySearch';
import PfToolRepository from './components/PfToolRepository';
import Strains from './components/Strains';
import ReportsDashboard from './components/Reports';
import GeneDashboard from './components/Gene';
import ProteinDashboard from './components/Protein';
import AdditiveAssignmentDashboard from './components/Additive/AdditiveAssignmentDashboard';
import VectorDashboard from './components/Vector/VectorDashboard';
import MicrobialStrainsDashboard from './components/Vector/MicrobialStrainsDashboard';
import FARAWrapper from './components/FARA/FARAWrapper';


const App = () => (
  <Routes>
    <Route element={<BaseLayout />}>
      <Route path="/login" element={<LogIn />} />
      <Route path="/forgotPassword" element={<ForgotPassword />} />
      <Route path="/verifyotp" element={<VerifyOtp />} />
      <Route path="/fara" element={<FARAWrapper />} />
      <Route element={<PrivateLayout />}>
        <Route path="/" element={<Navigate to="/plants" replace />} />
        <Route path="/plants/:plantId" element={<PlantWrapper />} />
        <Route path="/plants" element={<PlantsDashboard />} />
        <Route path="/additives/:additiveId" element={<AdditiveWrapper />} />
        <Route path="/ultra-processed/:additiveId" element={<AdditiveWrapper />}
        />
        <Route path="/animal-based/:additiveId" element={<AdditiveWrapper />} />
        <Route path="/additive-assignment/:additiveId" element={<AdditiveWrapper />}
        />
        <Route  path="/additives/:additiveId/:tab" element={<AdditiveWrapper />}
        />
        <Route path="/additives" element={<AdditivesDashboard />} />
        <Route  path="/additive-assignment" element={<AdditiveAssignmentDashboard />}
        />
        <Route
          path="/ultra-processed" element={<UltraProcessedAdditivesDashboard />}
        />
        <Route
          path="/animal-based"
          element={<AnimalBasedAdditivesDashboard />}
        />
        <Route path="/reports" element={<ReportsDashboard />} />
        <Route path="/gene" element={<GeneDashboard />} />
        <Route path="/protein" element={<ProteinDashboard />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/change-password" element={<ChangeProfilePassword />} />
        <Route path="/internet" element={<Internet />} />
        <Route path="/smartSearch" element={<SmartSearch />} />
        <Route path="/SecondarySearch" element={<SecondarySearch />} />
        <Route path="/PfToolRepository" element={<PfToolRepository />} />
        <Route path="/Strains" element={<Strains />} />
        <Route path="*" element={<NotFound />} />
        <Route element={<AdminLayout />}>
          <Route path="/users" element={<UsersList />} />
          <Route path="/users/:userId" element={<Profile />} />
          <Route path="/users/add" element={<Profile />} />
          <Route path="/plants/import" element={<ImportedData />} />
          <Route path="/additives/import" element={<ImportedData />} />
        </Route>
        <Route path="/vector"  element={<VectorDashboard />} />
        <Route path="/microbial-strains"  element={<MicrobialStrainsDashboard />} />
      </Route>
    </Route>
  </Routes>
);

export default App;
