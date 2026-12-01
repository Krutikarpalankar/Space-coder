
import { Routes, Route } from 'react-router-dom';

import Dashboard from './Pages/Dashboard';
import Certificate from './Pages/Certificates';
import Hackthons from './Pages/Hackthons';
import Nav from './Nav';
import Leaderboard from './Pages/Leaderboard';
import Problems from './Pages/Problems';
import ProblemDetails from './Pages/ProblemDetails';
import Resister from './Auth/Register';
import SubmissionResult from './Pages/SubmissionResult';
import MySubmissions from './Pages/MySubmissions';
import Login from './Auth/Login';
import ProtectedRoute from './Components/ProtectedRoute';
import Profile from './Pages/Profile';
import ChangePassword from "./Pages/ChangePassword";
import AIHelper from "./Pages/AIHelper";
function App() {
  return (
    <div>
      <Nav />

      <Routes>

        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Resister />} />

        {/* Protected Routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/certificates" element={<Certificate />} />
          <Route path="/hackthons" element={<Hackthons />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="/problems" element={<Problems />} />
          <Route path="/problems/:id" element={<ProblemDetails />} />
          <Route path="/submissions/:id" element={<SubmissionResult />} />
          <Route path="/my-submissions" element={<MySubmissions />} />
           <Route path="/profile" element={<Profile />} />
           <Route path="/ai-helper" element={<AIHelper />} />
          
        </Route>
          <Route path="/change-password" element={<ChangePassword />} />
      </Routes>
    </div>
  );
}

export default App;
