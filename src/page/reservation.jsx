import React from "react";
import { useNavigate } from "react-router-dom";

const Reservation = ({ buses, setCurrentBus }) => {
  const navigate = useNavigate();

  const reserveSeat = (index) => {
    setCurrentBus(index);
    console.log(index);
    navigate("/booking");
  };
  console.log(buses, "buss");

  return (
    <>
      <div className="bg-gray-500 text-white rounded-xl shadow-md p-4 ">
        <h3 className="text-lg font-semibold mb-2">Bus Details</h3>
        <div className="space-y-4">
          {buses?.map((bus, index) => (
            <>
              <div
                key={index}
                className="border p-3 rounded flex flex-col md:flex-row md:justify-between md:items-center gap-4"
              >
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => reserveSeat(index)}
                    className="mt-2 bg-green-600 text-white px-4 py-2 rounded"
                  >
                    Reserve
                  </button>
                  <img
                    src={bus.image}
                    alt="Bus"
                    className="w-24 h-24 object-cover rounded"
                  />
                </div>
                <p>
                  <strong>Name:</strong>
                  {bus.name}
                </p>
                <p>
                  <strong>Date:</strong>
                  {bus.date}
                </p>
                <p>
                  <strong>From:</strong>
                  {bus.from}
                </p>
                <p>
                  <strong>To:</strong>
                  {bus.to}
                </p>
                <p>
                  <strong>Time:</strong>
                  {bus.time}
                </p>
                <p>
                  <strong>Bus Number:</strong>
                  {bus.busNumber}
                </p>
                <p>
                  <strong>Driver:</strong>
                  {bus.driver || "Assigned later"}
                </p>
                {bus.reviews.length > 0 && (
                  <div>
                    <p>
                      <strong>Reviews:</strong>
                    </p>
                    <ul className="list-disc list-inside text=sm">
                      {bus.reviews.map((review, idx) => (
                        <li key={idx}>{review}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </>
          ))}
        </div>
      </div>
    </>
  );
};

export default Reservation;
