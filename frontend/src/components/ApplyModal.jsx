import React, { useState, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const API_URL = 'http://localhost:5000/api';

// This component takes the jobId and a function to close itself as props
const ApplyModal = ({ jobId, closeModal }) => {
  const [file, setFile] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const { token } = useContext(AuthContext);

  // Handle file selection
  const handleFileChange = (e) => {
    setFile(e.target.files[0]); // Get the first file
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!file) {
      setError('Please select a resume file (PDF only).');
      return;
    }

    setLoading(true);

    // We must use FormData because we are uploading a file
    const formData = new FormData();
    formData.append('resume', file); // 'resume' must match the backend's field name

    try {
      // Send the POST request with the file and auth token
      await axios.post(
        `${API_URL}/applications/${jobId}/apply`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
            'x-auth-token': token, // Add the auth token
          },
        }
      );
      
      // On success
      setLoading(false);
      setSuccess(true);
      // Automatically close the modal after 2 seconds
      setTimeout(() => {
        closeModal();
      }, 2000);

    } catch (err) {
      setError(err.response?.data?.msg || 'Application failed. Please try again.');
      console.error(err);
      setLoading(false);
    }
  };

  return (
    // Modal Overlay
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
      {/* Modal Content */}
      <div className="bg-white p-8 rounded-lg shadow-2xl w-full max-w-md">
        
        {success ? (
          // Success Message
          <div className="text-center">
            <h2 className="text-2xl font-bold text-green-600 mb-4">Application Sent!</h2>
            <p>Your application has been successfully submitted.</p>
          </div>
        ) : (
          // Application Form
          <>
            <h2 className="text-2xl font-bold mb-6 text-gray-900">Apply for Job</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="resume" className="block text-sm font-medium text-gray-700">
                  Upload Resume (PDF only)
                </label>
                <input
                  id="resume"
                  name="resume"
                  type="file"
                  accept=".pdf" // Restrict to PDF files
                  required
                  onChange={handleFileChange}
                  className="mt-1 block w-full text-sm text-gray-500
                    file:mr-4 file:py-2 file:px-4
                    file:rounded-full file:border-0
                    file:text-sm file:font-semibold
                    file:bg-purple-50 file:text-purple-700
                    hover:file:bg-purple-100"
                />
              </div>

              {error && <p className="text-sm text-red-600 text-center">{error}</p>}

              <div className="flex justify-end space-x-4">
                <button
                  type="button"
                  onClick={closeModal}
                  disabled={loading}
                  className="px-5 py-2 rounded-full text-gray-700 bg-gray-100 hover:bg-gray-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-5 py-2 rounded-full text-white bg-purple-700 hover:bg-blue-600 disabled:bg-gray-400"
                >
                  {loading ? 'Submitting...' : 'Submit Application'}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default ApplyModal;