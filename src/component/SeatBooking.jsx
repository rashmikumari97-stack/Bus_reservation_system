import React, { useState } from 'react'

const seats = Array.from({length:20},(_,i)=>i+1);

export default function SeatBooking({bookings,onBook}) {
  
    const [selected,setSelected] = useState(null)
    return (
        <div classname="bg-white rounded shadow p-6 flex-1">
            <h2 classname="text-xl font-semibold mb-4">Select a seat</h2>
            <div className='grid grid-cols-5 gap-4 mb-4'>
                {seats.map((seat)=>(
                    <button 
                    key={seat}
                    className={`w-12 h-12 rounded ${bookings.seat?.includes(seat)?"bg-red-400 cursor-not-allowed":""}
                    ${selected === seat?"bg-blue-500 text-white":"bg-gray-200"}`}
                    disabled={bookings?.includes(seat)}
                    onClick={()=>setSelected(seat)}
                    >
                        {seat}
                    </button>
                ))}
            </div>
            <button className='bg-blue-600 text-white px-4 py-2 rounded mt-2'
            disabled={!selected || bookings?.includes(selected)}
            onClick={()=>{onBook(selected)
                setSelected(null)
            }}>
            Book Seat
            </button>
    

        </div>
    )
}