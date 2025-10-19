import React, { useContext } from 'react'; // Import useContext
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext'; // Import our context

const Navbar = () => {
  // Get user and logout function from the context
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout(); // Call the logout function from context
    navigate('/login'); // Redirect to login page
  };

  // JSX for logged-out users
  const guestLinks = (
    <>
      <li>
        <Link to="/login" className="text-gray-700 hover:text-purple-700 font-medium">Login</Link>
      </li>
      <li>
        <Link 
          to="/signup" 
          className="bg-purple-700 text-white font-medium px-5 py-2 rounded-full hover:bg-blue-600 transition duration-300"
        >
          Sign Up
        </Link>
      </li>
    </>
  );

  // JSX for logged-in users
  const authLinks = (
    <>
      <li>
        {/* This will link to the correct dashboard based on the user's role */}
        <Link 
          to={user?.role === 'employer' ? '/dashboard/employer' : '/dashboard/candidate'} 
          className="text-gray-700 hover:text-purple-700 font-medium"
        >
          Dashboard
        </Link>
      </li>
      <li>
        <button 
          onClick={handleLogout}
          className="bg-purple-700 text-white font-medium px-5 py-2 rounded-full hover:bg-blue-600 transition duration-300"
        >
          Logout
        </button>
      </li>
    </>
  );

  return (
    <nav className="bg-white shadow-md h-20 flex items-center justify-center sticky top-0 z-50">
      <div className="flex justify-between items-center w-full max-w-6xl px-6">
        {/* Logo */}
        <Link to="/" className="text-3xl font-bold text-purple-700">
          Job Board
        </Link>
        
        {/* Navigation Links */}
        <ul className="flex items-center space-x-6">
          <li>
            <Link to="/" className="text-gray-700 hover:text-purple-700 font-medium">Home</Link>
          </li>
          <li>
            <Link to="/jobs" className="text-gray-700 hover:text-purple-700 font-medium">Jobs</Link>
          </li>
          
          {/* Conditionally render links based on user state */}
          {user ? authLinks : guestLinks}

        </ul>
      </div>
    </nav>
  );
};

export default Navbar;