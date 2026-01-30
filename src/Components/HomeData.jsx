import React from 'react';
import { useLoaderData, useNavigate, useParams } from 'react-router';

const HomeData = () => {
  const data = useLoaderData();
  const { id } = useParams();
  const navigate = useNavigate();

  const person = data.find(p => p.id === parseInt(id));

  if (!person) return <p className="text-center mt-10">User not found</p>;

  return (
    <div
      className="
        card bg-base-100 shadow-lg
        p-4 sm:p-6 md:p-8
        text-black font-style
        max-w-xl mx-auto
        mt-5
      "
    >
      {/* Name */}
      <h2
        className="
          text-xl sm:text-2xl
          font-bold
          flex justify-center
          text-center
          bg-gradient-to-r from-pink-500 
          via-red-500 
          via-purple-500 
          via-blue-500 
          via-cyan-400 
          via-green-400 
          to-yellow-400
          bg-clip-text text-transparent
          animate-pulse
        "
      >
        {person.name}
      </h2>

      {/* Department */}
      <h2 className="font-bold text-center mt-2 text-sm sm:text-base">
        {person.departmentName}
      </h2>

      {/* Contact */}
      <p className="mt-3 text-sm sm:text-base">
        <span className="text-lg sm:text-xl font-semibold">
          Contact:
        </span>{' '}
        {person.number}
      </p>

      {/* Hometown */}
      <p className="mt-2 text-sm sm:text-base">
        <span className="text-lg sm:text-xl font-semibold">
          HomeTown:
        </span>{' '}
        {person.hometown}
      </p>

      {/* Buttons */}
      <div
        className="
          flex flex-col sm:flex-row
          gap-3
          sm:items-center sm:justify-between
          mt-4
        "
      >
        <button
          onClick={() => navigate(-1)}
          className="btn bg-amber-500 w-full sm:w-auto"
        >
          Go Back
        </button>

        <a
          href={person.facebook}
          target="_blank"
          rel="noopener noreferrer"
          className="btn bg-blue-400 active:bg-blue-700 w-full sm:w-auto"
        >
          Facebook
        </a>
      </div>
    </div>
  );
};

export default HomeData;
