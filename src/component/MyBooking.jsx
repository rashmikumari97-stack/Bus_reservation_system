import React from "react";
const MyBookings = ({ bookings, onCancel }) => {

  

  return (
    <div className="bg-white rounded shadow p-6 flex-1">
      <h2 className="text-xl fomt-semibold mb-4">MY Bookings</h2>
      {bookings?.length === 0 ? (
        <p className="text-grey-500">No Bookings yet</p>
      ) : (
        <ul>
          {bookings?.length && bookings?.map((booking) => (
            <li key={booking?.bus?.id} className="flex items-center justify-between mb-2">
              { (
                <div className="border p-3 rounded flex flex-col md:flex-row md:justify-between md:items-center gap-4">
                  <div className="flex items-center gap-4"></div>
                  <p>
                    <strong>Name:</strong>
                    {booking?.bus?.name}
                  </p>
                  <p>
                    <strong>Date:</strong>
                    {booking?.bus?.date}
                  </p>
                  <p>
                    <strong>From:</strong>
                    {booking?.bus?.from}
                  </p>
                  <p>
                    <strong>To:</strong>
                    {booking?.bus?.to}
                  </p>
                  <p>
                    <strong>Time:</strong>
                    {booking?.bus?.time}
                  </p>
                  <p>
                    <strong>Bus Number:</strong>
                    {booking?.bus?.busNumber}
                  </p>
                  <p>
                    <strong>Driver:</strong>
                    {booking?.bus?.driver || "Assigned later"}
                  </p>
                </div>
              )}
              <span>Seat{booking?.seat?.join(',')}</span>
              {booking?.seat?.map((seat)=>
              <button
              key={seat}
                className="bg-red-500 text-white px-2 py-1 rounded"
                onClick={() => onCancel(seat, booking.bus.id )}
              >
                Cancel Seat {seat}
              </button>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default MyBookings;
