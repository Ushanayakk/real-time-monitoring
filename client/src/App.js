import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Settings from './pages/Settings';


function App() {
  return (
    <Router>
      <nav style={{ background: '#007bff', padding: '10px' }}>
        <Link to="/" style={{ color: 'white', marginRight: '20px' }}>Dashboard</Link>
        <Link to="/settings" style={{ color: 'white' }}>Settings</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
    </Router>
  );
}

export default App;
