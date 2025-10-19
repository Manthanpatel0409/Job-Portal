import React, { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';
// This is your backend's base URL
const BACKEND_URL = 'http://localhost:5000'; 

const JobApplicationsPage = () => {
  const { id: jobId } = useParams(); // Get the job ID from the URL
  const { token } = useContext(AuthContext);
  
  const [applications, setApplications] = useState([]);
  const [jobTitle, setJobTitle] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (token && jobId) {
      const fetchApplications = async () => {
        try {
          // Fetch the job details first to get the title (optional, but nice)
          const jobRes = await axios.get(`${API_URL}/jobs/${jobId}`);
          setJobTitle(jobRes.data.title);

          // Fetch the applications for this job
          const appRes = await axios.get(
            `${API_URL}/applications/job/${jobId}`,
            {
              headers: { 'x-auth-token': token }, // Send auth token
            }
          );
          setApplications(appRes.data);
        } catch (err) {
          setError('Failed to fetch applications. You may not be authorized.');
          console.error(err);
        } finally {
          setLoading(false);
        }
      };

      fetchApplications();
    }
  }, [jobId, token]);

  if (loading) {
    return <div className="text-center p-10">Loading applications...</div>;
  }

  if (error) {
    return <div className="text-center p-10 text-red-500">{error}</div>;
  }

  return (
    <div className="max-w-6xl mx-auto p-8 bg-gray-50 min-h-screen">
      <Link to="/dashboard/employer" className="text-purple-700 hover:underline mb-4 inline-block">
        &larr; Back to Dashboard
      </Link>
      
      <h1 className="text-3xl font-bold mb-2 text-gray-900">Applications for:</h1>
      <h2 className="text-2xl font-semibold text-purple-700 mb-8">{jobTitle}</h2>

      <div className="bg-white p-6 rounded-lg shadow-md">
        {applications.length > 0 ? (
          <div className="space-y-6">
            {applications.map((app) => (
              <div key={app._id} className="border border-gray-200 p-4 rounded-lg">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800">
                      {app.candidateId.name}
                    </h3>
                    <p className="text-gray-600">{app.candidateId.email}</p>
                    <p className="text-sm text-gray-500 mt-1">
                      Applied on: {new Date(app.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div>
                    {/* Link directly to the static file on the backend */}
                    <a
                      href={`${BACKEND_URL}/${app.resume}`}
                      target="_blank" // Opens in a new tab
                      rel="noopener noreferrer"
                      className="inline-block bg-purple-700 text-white font-medium px-5 py-2 rounded-full hover:bg-blue-600 transition duration-300"
                    >
                      View Resume
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500">No applications found for this job yet.</p>
        )}
      </div>
    </div>
  );
};

export default JobApplicationsPage;