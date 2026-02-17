import React, { useEffect } from "react";
import SeatBooking from "../component/SeatBooking";
import MyBookings from "../component/MyBooking";


const Bookingmodule = ({ buses, currentBus, setCurrentBus,bookings, setBookings }) => {
console.log(bookings,'booking')

useEffect(()=>{const saved = JSON.parse(localStorage.getItem('bookings')) || []
setBookings(saved);},[])

//useEffect(()=> {localStorage.setItem('bookings', JSON.stringify(bookings))},[bookings])

const handleBook = (seat) => {
   const selectedBus = buses[currentBus]
   const existingBookings = JSON.parse(localStorage.getItem("bookings")) || [];
   const busIndex = existingBookings.findIndex(b => b.bus.id === selectedBus.id)
   if(busIndex > -1) {
    const busBooking = existingBookings[busIndex];
    if(! busBooking.seat.includes(seat)){
        busBooking.seat.push(seat)
    }
   }
   else{
    existingBookings.push({
        bus:selectedBus,
        seat:[seat]
    })
   }

   localStorage.setItem('bookings',JSON.stringify(existingBookings));
    setBookings(existingBookings)
 
   };



const handleCancel = (seat, busId) => {
    let updated = bookings.map((b) =>{ 
        
        if(b.bus.id === busId){
            return {...b, seat: b.seat.filter((s) => s !== seat)}
    }
return b;
});
  updated = updated.filter((booking) => booking.seat.length > 0);
    setBookings(updated);
    localStorage.setItem("bookings", JSON.stringify(updated))
   };
 


  

  return (<>
    <div className="min-h-screen bg-grey-100 p-8">
      <h1 className="text-3xl font-bold mb-6 text-center">Bus Seat</h1>
      <div className="gap-8">
        <SeatBooking
          bookings={bookings}
          onBook={handleBook}
          setCurrentBus={setCurrentBus}
          
        />
      

       
      </div>
      <div>
      <MyBookings bookings={bookings} onCancel={handleCancel} />
      </div>
     
    </div>


 </> );
};

export default Bookingmodule;
