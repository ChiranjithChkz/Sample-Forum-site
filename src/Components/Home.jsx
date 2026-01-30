import { Link, useLoaderData } from 'react-router';
import Marquee from 'react-fast-marquee';
import { useState } from 'react';

const Home = () => {

  const [user , setUser] = useState(null);
  const data = useLoaderData();

  return (
    <div className="px-3 md:px-10">

      {/* 🔔 Marquee Section */}
      <div className="
        mt-4 md:mt-0
         mt-130
        bg-gray-200
        rounded-xl
        p-3 md:p-5
        text-red-600
        text-sm md:text-xl
        font-style
      ">
        <Marquee speed={40} pauseOnHover={true}>
          Welcome to our green heaven. We hope you are all doing great.
          It’s great news that you are going to attend the admission test at CUET.
          If you need any kind of help, feel free to contact any of us.
          We will do our best to support you.
        </Marquee>
      </div>

      {/* 🎓 Heading Section */}
      <h1 className="
        text-center
        font-extrabold
        font-style
        mt-8 md:mt-12
        mb-6 md:mb-12
        text-3xl md:text-6xl
        bg-gradient-to-br from-green-500 via-cyan-400 to-blue-600
        bg-clip-text text-transparent
      ">
        Welcome to Batch - 2025
        <br />
        <span className="text-2xl md:text-3xl hover:text-red-600 transition">
          Admission <br /> Help Desk Number
        </span>
      </h1>

      {/* 👥 Cards Section */}
      <div className="
        grid
        grid-cols-1
        sm:grid-cols-2
        md:grid-cols-3
        gap-6
      ">
        {data.map((person) => (
          <div
            key={person.id}
            className="
              bg-gray-200
              rounded-xl
              shadow-md
              p-5
              text-center
              hover:shadow-xl
              transition
            "
          >
            {/* Name */}
            <h2 className="
              font-bold
              text-lg md:text-2xl
              font-style
              bg-gradient-to-r
              from-pink-500 via-purple-500 via-blue-500 to-green-400
              bg-clip-text text-transparent
            ">
              {person.name}
            </h2>

            {/* Department */}
            <p className="text-gray-600 mt-1 text-sm md:text-base">
              {person.departmentName}
            </p>

            {/* Details Button */}
            <Link
              to={`/details/${person.id}`}
              className="
                inline-block
                mt-4
                font-semibold
                text-sm md:text-lg
                bg-gradient-to-r
                from-fuchsia-600 via-indigo-600 to-cyan-400
                bg-clip-text text-transparent
                hover:scale-105
                transition
              "
            >
              View Details →
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
