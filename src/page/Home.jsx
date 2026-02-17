import React, {  useEffect } from "react";
import MyBookings from "../component/MyBooking";

const Home = ({bookings ,setBookings }) => {
    const isLoggedIn = localStorage.getItem("login");
    
    
    useEffect(()=>{const saved = JSON.parse(localStorage.getItem('bookings')) || []
    setBookings(saved);},[])

    // const user = localStorage.getItem("username");
    // console.log(user,"u")
    
  const handleCancel = (seat, busId) => {let updated = bookings.map((b) =>{ 
        
        if(b.bus.id === busId){
            return {...b, seat: b.seat.filter((s) => s !== seat)}
    }
return b;
});
  updated = updated.filter((booking) => booking.seat.length > 0);
    setBookings(updated);
    localStorage.setItem("bookings", JSON.stringify(updated))
   };
  // console.log(user,"ggg")

  return (
    <div className="min-h-screen bg-grey-100 p-8">
        
    {isLoggedIn === "true" ?(<> 
     {/* <h2>  {`Welcome! ${user}`}</h2> */}
    <h1 className="text-3xl font-bold mb-6 text-center">Bus Seat</h1>
      
   
      <MyBookings bookings={bookings}   onCancel={handleCancel} /> </>):
      
      <img  src="https://user-images.githubusercontent.com/110565344/221412365-74a20f45-5d8d-4b5d-8549-1f9c6c14405a.png"/> }
      
    </div>
  );
};

export default Home;
