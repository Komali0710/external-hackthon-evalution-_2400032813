import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getRoleDisplay = (role) => {
    const roleMap = {
      admin: 'Administrator',
      donor: 'Donor',
      recipient: 'Recipient',
      logistics: 'Logistics Coordinator',
    };
    return roleMap[role] || role;
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand" onClick={() => navigate('/dashboard')}>
          <span className="brand-icon">❤️</span>
          <span className="brand-text">Donation Platform</span>
        </div>
        
        <div className="navbar-user">
          <span className="user-info">
            <span className="user-name">{user?.name}</span>
            <span className="user-role">{getRoleDisplay(user?.role)}</span>
          </span>
          <button onClick={handleLogout} className="logout-button">
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

