import React, { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../../context/auth";
import { FaPhone } from "react-icons/fa";
import { Helmet } from "react-helmet";

const AllUsers = () => {
  const [users, setUsers] = useState([]);
  const [auth] = useAuth();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        let response = await axios.get(`${import.meta.env.VITE_HOST_URI}/api/v1/auth/all-users`, {
          headers: { Authorization: auth.token },
        });

        setUsers(response.data.data);
      } catch (error) {
        console.error("Error adding address:", error);
      }
    };

    fetchUser();
  }, []);
  return (
    <div className="bg-white rounded border shadow p-5 min-h-full">
       <Helmet>
        <title>NexaHub.com |Admin-All Users</title>
      </Helmet>
      <h1 className="text-xl font-bold ">All Users</h1>

      <div className="grid md:grid-cols-2  gap-6 m-4">
        {users &&
          users?.map((user) => (
            <div
              key={user?._id}
              className="flex p-4 border gap-2 shadow rounded  bg-gray-50"
            >
              <img
                src={user?.profilePicture}
                alt={user?.fullname}
                className="h-14 w-14 object-contain"
              />
              <div className="w-full">
                <h3 className="text-sm">{user?.email}</h3>
                <div className="flex  justify-between">
                <span>{user?.fullname}</span>
                <span className="text-sm text-gray-500 font-semibold flex items-center  gap-1"><FaPhone size={13} className="rotate-90 "/>{user?.mobile}</span>
                </div>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
};

export default AllUsers;
