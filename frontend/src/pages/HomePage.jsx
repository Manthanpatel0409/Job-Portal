import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import JobCard from '../components/JobCard'; // We'll reuse our JobCard component

const API_URL = 'http://localhost:5000/api';

const HomePage = () => {
  const [featuredJobs, setFeaturedJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch the 3 most recent jobs
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await axios.get(`${API_URL}/jobs`);
        // Get the 3 most recent jobs
        setFeaturedJobs(response.data.slice(0, 3)); 
      } catch (err) {
        console.error("Failed to fetch jobs:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchJobs();
  }, []);

  return (
    <div className="bg-white">
      {/* --- Hero Section --- */}
      <section className="bg-gradient-to-r from-purple-700 to-blue-600 text-white">
        <div className="max-w-6xl mx-auto px-6 py-24 text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-4">
            Find Your Dream Job Today
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-purple-100">
            Explore thousands of job openings from top companies.
          </p>
          <div className="flex justify-center space-x-4">
            <Link
              to="/jobs"
              className="bg-white text-purple-700 font-bold px-8 py-3 rounded-full text-lg hover:bg-gray-100 transition duration-300"
            >
              Browse All Jobs
            </Link>
            <Link
              to="/signup"
              className="bg-transparent border-2 border-white text-white font-bold px-8 py-3 rounded-full text-lg hover:bg-white hover:text-purple-700 transition duration-300"
            >
              Post a Job
            </Link>
          </div>
        </div>
      </section>

      {/* --- Featured Jobs Section --- */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
            Recent Job Openings
          </h2>
          {loading ? (
            <p className="text-center">Loading jobs...</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredJobs.map((job) => (
                <JobCard key={job._id} job={job} />
              ))}
            </div>
          )}
          <div className="text-center mt-12">
            <Link
              to="/jobs"
              className="text-purple-700 font-semibold text-lg hover:underline"
            >
              View All Job Listings &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* --- "How it Works" / Category Section --- */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* For Candidates */}
          <div className="bg-white p-8 rounded-lg shadow-lg border border-gray-100">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              For Candidates
            </h3>
            <p className="text-gray-700 mb-6">
              Create an account, find the perfect job, and apply directly to top employers. Your next career move is just a click away.
            </p>
            <Link
              to="/signup"
              className="bg-purple-700 text-white font-medium px-6 py-2 rounded-full hover:bg-blue-600 transition duration-300"
            >
              Register Now
            </Link>
          </div>

          {/* For Employers */}
          <div className="bg-white p-8 rounded-lg shadow-lg border border-gray-100">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              For Employers
            </h3>
            <p className="text-gray-700 mb-6">
              Post your job openings and connect with thousands of qualified candidates. Our platform makes hiring simple and efficient.
            </p>
            <Link
              to="/dashboard/employer"
              className="bg-gray-800 text-white font-medium px-6 py-2 rounded-full hover:bg-gray-900 transition duration-300"
            >
              Post a Job
            </Link>
          </div>
        </div>
      </section>

      {/* --- Final Call to Action --- */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Get Started Today
          </h2>
          <p className="text-xl text-gray-700 mb-8">
            Whether you're looking for a new role or hiring top talent, we're here to help.
          </p>
          <Link
            to="/signup"
            className="bg-purple-700 text-white font-bold px-10 py-4 rounded-full text-lg hover:bg-blue-600 transition duration-300"
          >
            Create an Account
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;