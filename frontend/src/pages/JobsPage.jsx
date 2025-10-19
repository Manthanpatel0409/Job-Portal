import React, { useState, useEffect } from 'react';
import axios from 'axios'; // Import axios
import JobCard from '../components/JobCard';

// Define the base URL for your API
const API_URL = 'http://localhost:5000/api';

const JobsPage = () => {
  // State to hold the list of jobs, loading status, and errors
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // useEffect hook to fetch data when the component mounts
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        // Make a GET request to your backend's /api/jobs endpoint
        const response = await axios.get(`${API_URL}/jobs`);
        
        // Update the state with the fetched jobs
        setJobs(response.data);
      } catch (err) {
        // Handle any errors
        setError('Failed to fetch jobs. Please try again later.');
        console.error(err);
      } finally {
        // Set loading to false once the request is complete
        setLoading(false);
      }
    };

    fetchJobs();
  }, []); // The empty array [] means this effect runs only once

  // --- Render based on loading or error state ---
  if (loading) {
    return <div className="text-center p-10">Loading jobs...</div>;
  }

  if (error) {
    return <div className="text-center p-10 text-red-500">{error}</div>;
  }

  // --- Render the list of jobs ---
  return (
    <div className="bg-gray-50 min-h-screen p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Available Jobs</h1>
        
        {/* Check if there are jobs to display */}
        {jobs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Map over the jobs array and render a JobCard for each one */}
            {jobs.map((job) => (
              <JobCard key={job._id} job={job} />
            ))}
          </div>
        ) : (
          <div className="text-center p-10 bg-white rounded-lg shadow-md">
            No jobs found.
          </div>
        )}
      </div>
    </div>
  );
};

export default JobsPage;