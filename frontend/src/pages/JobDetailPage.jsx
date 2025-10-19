// import React, { useState, useEffect, useContext } from 'react';
// import { useParams, useNavigate } from 'react-router-dom';
// import axios from 'axios';
// import { AuthContext } from '../context/AuthContext';

// const API_URL = 'http://localhost:5000/api';

// const JobDetailPage = () => {
//   const [job, setJob] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const { id } = useParams(); // Get the job ID from the URL
//   const { user } = useContext(AuthContext); // Get the logged-in user
//   const navigate = useNavigate();

//   useEffect(() => {
//     const fetchJob = async () => {
//       try {
//         const response = await axios.get(`${API_URL}/jobs/${id}`);
//         setJob(response.data);
//       } catch (err) {
//         setError('Job not found or an error occurred.');
//         console.error(err);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchJob();
//   }, [id]); // Re-run the effect if the ID in the URL changes

//   const handleApply = () => {
//     // We will build the full application logic in the next step
//     // For now, just show an alert or redirect
//     alert('Application modal/form would open here.');
//     // Or, if you want to navigate to a dedicated application page:
//     // navigate(`/apply/${id}`);
//   };

//   if (loading) {
//     return <div className="text-center p-10">Loading job details...</div>;
//   }

//   if (error) {
//     return <div className="text-center p-10 text-red-500">{error}</div>;
//   }

//   if (!job) {
//     return <div className="text-center p-10">Job not found.</div>;
//   }

//   return (
//     <div className="bg-gray-50 min-h-screen py-12 px-4">
//       <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-8">
//         {/* Header */}
//         <div className="border-b border-gray-200 pb-6 mb-6">
//           <h1 className="text-4xl font-bold text-gray-900">{job.title}</h1>
//           <p className="text-2xl font-semibold text-purple-700 mt-2">{job.company}</p>
//           <p className="text-lg text-gray-600 mt-1">{job.location}</p>
//         </div>

//         {/* Apply Button */}
//         {user && user.role === 'candidate' && (
//           <div className="mb-6">
//             <button
//               onClick={handleApply}
//               className="w-full bg-purple-700 text-white font-bold px-6 py-3 rounded-full hover:bg-blue-600 transition duration-300 text-lg"
//             >
//               Apply for this job
//             </button>
//           </div>
//         )}

//         {/* Job Description */}
//         <div>
//           <h2 className="text-2xl font-semibold text-gray-800 mb-4">Job Description</h2>
//           {/* Use 'whitespace-pre-wrap' to respect newlines and spacing from the backend */}
//           <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
//             {job.description}
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default JobDetailPage;






import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import ApplyModal from '../components/ApplyModal'; // 1. Import the modal

const API_URL = 'http://localhost:5000/api';

const JobDetailPage = () => {
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false); // 2. Add state for modal
  const { id } = useParams();
  const { user } = useContext(AuthContext);

  useEffect(() => {
    // ... (useEffect logic remains exactly the same as before) ...
    const fetchJob = async () => {
      try {
        const response = await axios.get(`${API_URL}/jobs/${id}`);
        setJob(response.data);
      } catch (err) {
        setError('Job not found or an error occurred.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchJob();
  }, [id]);

  const handleApply = () => {
    setShowModal(true); // 3. Open the modal
  };

  if (loading) { 
    return <div className="text-center p-10">Loading job details...</div>;
  }
  if (error) {
    return <div className="text-center p-10 text-red-500">{error}</div>;
   }
  if (!job) { 
    return <div className="text-center p-10">Job not found.</div>;
  }

  return (
    <> {/* Use a fragment to allow modal overlay */}
      <div className="bg-gray-50 min-h-screen py-12 px-4">
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-8">
          {/* Header */}
          <div className="border-b border-gray-200 pb-6 mb-6">
            <h1 className="text-4xl font-bold text-gray-900">{job.title}</h1>
            <p className="text-2xl font-semibold text-purple-700 mt-2">{job.company}</p>
            <p className="text-lg text-gray-600 mt-1">{job.location}</p>
          </div>

          {/* Apply Button */}
          {user && user.role === 'candidate' && (
            <div className="mb-6">
              <button
                onClick={handleApply} // 4. This now opens the modal
                className="w-full bg-purple-700 text-white font-bold px-6 py-3 rounded-full hover:bg-blue-600 transition duration-300 text-lg"
              >
                Apply for this job
              </button>
            </div>
          )}

          {/* Job Description */}
          {/* ... (Job description section is the same as before) ... */}
          <div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Job Description</h2>
            <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
              {job.description}
            </p>
          </div>
        </div>
      </div>

      {/* 5. Conditionally render the modal */}
      {showModal && (
        <ApplyModal 
          jobId={job._id} 
          closeModal={() => setShowModal(false)} 
        />
      )}
    </>
  );
};

export default JobDetailPage;