// import React, { useContext } from 'react';
// import { AuthContext } from '../context/AuthContext';

// const CandidateDashboardPage = () => {
//   const { user } = useContext(AuthContext);

//   return (
//     <div className="max-w-6xl mx-auto p-8">
//       <h1 className="text-4xl font-bold mb-4">Your Dashboard</h1>
//       <p className="text-xl text-gray-700">
//         Welcome, <span className="font-semibold text-purple-700">{user?.name}</span>!
//       </p>
//       <p className="mt-2">This is your candidate dashboard, where you can manage your profile and view your job applications.</p>
//       {/* We will add the list of applications here in a future step */}
//     </div>
//   );
// };

// export default CandidateDashboardPage;



import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const CandidateDashboardPage = () => {
  const { user, token } = useContext(AuthContext); // Get the user and token
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // We only fetch if the user and token are available
    if (user && token) {
      const fetchMyApplications = async () => {
        try {
          const response = await axios.get(
            `${API_URL}/applications/my-applications`,
            {
              headers: { 'x-auth-token': token }, // Send the auth token
            }
          );
          setApplications(response.data);
        } catch (err) {
          setError('Failed to fetch applications.');
          console.error(err);
        } finally {
          setLoading(false);
        }
      };

      fetchMyApplications();
    }
  }, [user, token]); // Re-run if user or token changes

  // Helper function to get a color based on status
  const getStatusColor = (status) => {
    switch (status) {
      case 'Accepted': return 'text-green-600 bg-green-100';
      case 'Rejected': return 'text-red-600 bg-red-100';
      case 'Viewed': return 'text-blue-600 bg-blue-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-8 bg-gray-50 min-h-screen">
      <h1 className="text-4xl font-bold mb-4 text-gray-900">Your Dashboard</h1>
      <p className="text-xl text-gray-700 mb-8">
        Welcome, <span className="font-semibold text-purple-700">{user?.name}</span>!
      </p>

      {/* Applications Section */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Your Job Applications</h2>
        
        {loading && <p>Loading your applications...</p>}
        {error && <p className="text-red-500">{error}</p>}
        
        {!loading && !error && (
          <div className="space-y-4">
            {applications.length > 0 ? (
              applications.map((app) => (
                <div key={app._id} className="border border-gray-200 p-4 rounded-lg flex justify-between items-center">
                  <div>
                    <Link to={`/job/${app.jobId._id}`} className="text-xl font-semibold text-purple-700 hover:underline">
                      {app.jobId.title}
                    </Link>
                    <p className="text-gray-600">{app.jobId.company}</p>
                  </div>
                  <div>
                    <span 
                      className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(app.status)}`}
                    >
                      {app.status}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-gray-500">You have not applied to any jobs yet.</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default CandidateDashboardPage;