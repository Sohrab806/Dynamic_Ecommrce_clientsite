
import { useState, useEffect } from "react";
import axios from "axios";

export default function Shoprequest() {
  const [requests, setRequests] = useState([]);
  const [load, setLoad] = useState(false);


  const updateRequest = (id,status) => {
    setLoad(true);
    
    axios
      .put(`http://localhost:3000/shop/shop-requests/approve/${id}`, {
        status
      }, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      })
      .then((response) => {
        console.log(response.data);
      })
      .catch((error) => {
        console.error("Error updating shop request:", error);
      });
     };
     
  useEffect(() => {
    axios
      .get("http://localhost:3000/shop/shop-requests", {
        params: {
          page: 1,
          limit: 10,
          status: "pending",
        },
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      })
      .then((response) => {
        setRequests(response.data.data);
        console.log(response.data.data);
      })
      .catch((error) => {
        console.error("Error fetching shop requests:", error);
      });
  }, [load]);

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Shop Requests</h1>

      <div className="flex flex-col gap-6">
        {requests.map((request) => (
          <div
            key={request._id}
            className="flex flex-col lg:flex-row justify-between gap-6 bg-gray-100 rounded-2xl p-6 shadow-lg"
          >
            {/* LEFT SIDE */}
            <div className="flex flex-col items-center gap-3 min-w-[150px]">
              <div className="w-20 h-20 bg-gray-300 rounded-xl"></div>

              <h2 className="text-lg font-bold text-orange-500 text-center">
                {request.shopName?.toUpperCase()}
              </h2>

              <p className="text-sm text-gray-500 text-center">
                Owner: {request.ownerName?.toUpperCase()}
              </p>
            </div>

            {/* MIDDLE INFO */}
            <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm flex-1">

              <span className="font-semibold text-gray-600">Description</span>

              <span>{request.description}</span>

              <span className="font-semibold text-gray-600">Address</span>
              <span>{request.businessAddress}</span>

              <span className="font-semibold text-gray-600">Phone</span>
              <span>{request.phone}</span>

              <span className="font-semibold text-gray-600">Email</span>
              <span>{request.email}</span>

              <span className="font-semibold text-gray-600">Business Type</span>
              <span>{request.businessType}</span>

              <span className="font-semibold text-gray-600">Registration No</span>
              <span>{request.businessRegistrationNumber}</span>
            </div>

            {/* ACTION BUTTONS */}
            <div className="flex lg:flex-col gap-3 justify-center items-center">
              <button onClick={()=>{  updateRequest(request._id,'active') ;
                
               }} className="bg-green-500 hover:bg-green-600 text-white px-5 py-2 rounded-lg transition">
                Approve
              </button>

              <button onClick={()=>{   updateRequest(request._id,'suspended') ;
             
               }} className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg transition">
                Reject
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
