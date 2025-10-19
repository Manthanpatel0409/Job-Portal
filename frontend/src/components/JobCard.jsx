import React from 'react';
import { Link } from 'react-router-dom';

// This component receives a 'job' object as a prop
const JobCard = ({ job }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200 hover:shadow-lg transition-shadow duration-300">
      <div className="p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-1">{job.title}</h3>
        <p className="text-md font-medium text-purple-700 mb-2">{job.company}</p>
        <p className="text-gray-500 mb-4">{job.location}</p>
        
        {/* We'll truncate the description for the card view */}
        <p className="text-gray-700 text-sm mb-5 line-clamp-3">
          {job.description}
        </p>

        <Link 
          to={`/job/${job._id}`} // We'll create this route later
          className="inline-block bg-purple-700 text-white font-medium px-5 py-2 rounded-full hover:bg-blue-600 transition duration-300"
        >
          View Details
        </Link>
      </div>
    </div>
  );
};

export default JobCard;