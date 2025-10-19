// import React, { useContext } from 'react';
// import { AuthContext } from '../context/AuthContext';

// const EmployerDashboardPage = () => {
//   const { user } = useContext(AuthContext);

//   return (
//     <div className="max-w-6xl mx-auto p-8">
//       {/* THIS IS THE KEY LINE TO CHECK */}
//       <h1 className="text-4xl font-bold mb-4">Employer Dashboard</h1>
      
//       <p className="text-xl text-gray-700">
//         Welcome, <span className="font-semibold text-purple-700">{user?.name}</span>!
//       </p>
      
//       {/* THIS TEXT IS ALSO DIFFERENT */}
//       <p className="mt-2">This is your employer dashboard, where you can post new jobs and review applications.</p>
//     </div>
//   );
// };

// export default EmployerDashboardPage;


import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const EmployerDashboardPage = () => {
  const { user, token } = useContext(AuthContext);

  // State for the "Post Job" form
  const [formData, setFormData] = useState({
    title: '',
    company: '',
    location: '',
    description: '',
  });
  const [formLoading, setFormLoading] = useState(false);
  const [formError, setFormError] = useState('');
  const [formSuccess, setFormSuccess] = useState('');

  // State for the list of posted jobs
  const [myJobs, setMyJobs] = useState([]);
  const [jobsLoading, setJobsLoading] = useState(true);
  const [jobsError, setJobsError] = useState('');

  // --- 1. Fetch Posted Jobs on Page Load ---
  const fetchMyJobs = async () => {
    setJobsLoading(true);
    try {
      // Get all jobs from the public endpoint
      const response = await axios.get(`${API_URL}/jobs`);
      // Filter the jobs to find only the ones posted by this user
      const filteredJobs = response.data.filter(job => job.postedBy === user.id);
      setMyJobs(filteredJobs);
    } catch (err) {
      setJobsError('Failed to fetch your jobs.');
      console.error(err);
    } finally {
      setJobsLoading(false);
    }
  };
  
  useEffect(() => {
    if (user) {
      fetchMyJobs();
    }
  }, [user]);

  // --- 2. Handle "Post Job" Form ---
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormLoading(true);
    setFormError('');
    setFormSuccess('');

    try {
      // Send the new job data to the protected endpoint
      await axios.post(`${API_URL}/jobs`, formData, {
        headers: { 'x-auth-token': token },
      });
      setFormSuccess('Job posted successfully!');
      // Clear the form
      setFormData({ title: '', company: '', location: '', description: '' });
      // Refresh the list of jobs
      fetchMyJobs(); 
    } catch (err) {
      setFormError(err.response?.data?.msg || 'Failed to post job.');
      console.error(err);
    } finally {
      setFormLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-8 bg-gray-50 min-h-screen">
      <h1 className="text-4xl font-bold mb-4 text-gray-900">Employer Dashboard</h1>
      <p className="text-xl text-gray-700 mb-8">
        Welcome, <span className="font-semibold text-purple-700">{user?.name}</span>!
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* --- Column 1: Post a New Job Form --- */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Post a New Job</h2>
          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-gray-700">Job Title</label>
              <input type="text" name="title" id="title" required value={formData.title} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-purple-500 focus:border-purple-500" />
            </div>
            <div>
              <label htmlFor="company" className="block text-sm font-medium text-gray-700">Company Name</label>
              <input type="text" name="company" id="company" required value={formData.company} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-purple-500 focus:border-purple-500" />
            </div>
            <div>
              <label htmlFor="location" className="block text-sm font-medium text-gray-700">Location</label>
              <input type="text" name="location" id="location" required value={formData.location} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-purple-500 focus:border-purple-500" />
            </div>
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700">Job Description</label>
              <textarea name="description" id="description" rows="4" required value={formData.description} onChange={handleChange} className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-purple-500 focus:border-purple-500"></textarea>
            </div>
            
            {/* Form Messages */}
            {formError && <p className="text-sm text-red-600">{formError}</p>}
            {formSuccess && <p className="text-sm text-green-600">{formSuccess}</p>}

            <div>
              <button type="submit" disabled={formLoading} className="w-full flex justify-center py-2 px-4 border border-transparent rounded-full shadow-sm text-sm font-medium text-white bg-purple-700 hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 disabled:bg-gray-400">
                {formLoading ? 'Posting...' : 'Post Job'}
              </button>
            </div>
          </form>
        </div>

        {/* --- Column 2: Your Job Postings --- */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Your Job Postings</h2>
          {jobsLoading && <p>Loading your jobs...</p>}
          {jobsError && <p className="text-red-500">{jobsError}</p>}
          
          {!jobsLoading && !jobsError && (
            <div className="space-y-4">
              {myJobs.length > 0 ? (
                myJobs.map((job) => (
                  <div key={job._id} className="border border-gray-200 p-4 rounded-lg flex justify-between items-center">
                    <div>
                      <Link to={`/job/${job._id}`} className="text-xl font-semibold text-purple-700 hover:underline">
                        {job.title}
                      </Link>
                      <p className="text-gray-600">{job.location}</p>
                    </div>
                    {/* We will create this page in the next step */}
                    <Link to={`/dashboard/job/${job._id}/applications`} className="text-sm font-medium text-white bg-blue-600 px-3 py-1 rounded-full hover:bg-blue-700">
                      View Applications
                    </Link>
                  </div>
                ))
              ) : (
                <p className="text-gray-500">You have not posted any jobs yet.</p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EmployerDashboardPage;