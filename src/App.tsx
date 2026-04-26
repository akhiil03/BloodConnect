import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import FindDonors from './pages/FindDonors';
import RegisterDonor from './pages/RegisterDonor';
import EmergencyBoard from './pages/EmergencyBoard';
import DonorDashboard from './pages/DonorDashboard';
import PostRequest from './pages/PostRequest';

import { PersonaProvider } from './context/PersonaContext';

function App() {
  return (
    <PersonaProvider>
      <Router>
        <div className="min-h-screen flex flex-col bg-bg-light">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/find-donors" element={<FindDonors />} />
            <Route path="/register" element={<RegisterDonor />} />
            <Route path="/emergency-board" element={<EmergencyBoard />} />
            <Route path="/dashboard" element={<DonorDashboard />} />
            <Route path="/post-request" element={<PostRequest />} />
          </Routes>
        </main>
        <Footer />
        <Toaster position="top-right" />
      </div>
      </Router>
    </PersonaProvider>
  );
}

export default App;
