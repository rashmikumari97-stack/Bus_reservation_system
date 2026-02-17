import React from "react";


export const Header = () => {
  const isLoggedIn = localStorage.getItem("login");
// const navigate = useNavigate();
console.log(isLoggedIn,"isLoggedIn")

  return (
    <header className="w-full bg-gray-500 shadow">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
      <a href="/"><span className="text-xl font-bold text-white">Bus Reservation</span></a> 
      {isLoggedIn === 'true' && <a href="/reservation"><span className="text-xg font-bold text-white">Reservation</span></a>}
      
      {localStorage.getItem('user')==='admin' && (<> <a href="/admin"><span className="text-lg font-bold text-white">Admin</span></a>
        
        <a href="/users"><span className="text-lg font-bold text-white">users</span></a></>)}
        {isLoggedIn === "true" ? (
          <a href="/">
            <button onClick={()=>{localStorage.removeItem("login")
                localStorage.removeItem('user')
                localStorage.removeItem('username')
              

            }} className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition">
              Sign Out
            </button>
         </a>
        ) : (
          <a href="/login">
            <button
              className="px-4 py-2 bg-blue-600  text-white rounded hover:bg-blue-700 transition"

            >
              Sign In
            </button>
          </a>
        )}
       
      </div>
    </header>
  );
};
