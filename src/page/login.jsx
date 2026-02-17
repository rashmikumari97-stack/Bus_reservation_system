import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = ({users}) => {
  //const [users, setUsers] = useState([]);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [captcha, setCaptcha] = useState(generateCaptcha());
  const [captchaInput, setCaptchaInput] = useState("");
  const [showForgot, setShowForgot] = useState(false);
  const [method, setMethod] = useState("email");
  const[loggedInUser, setLoggedInUser] = useState(null);

  // const fetchUsers = async () => {
  //   const response = await axios.get(
  //     "https://jsonplaceholder.typicode.com/users"
  //   );
  //   setUsers(response?.data);
  // };
  // useEffect(() => {
  //   fetchUsers();
  // }, []);

  const navigate = useNavigate();

  function generateCaptcha() {
    return Math.random().toString(36).substring(2, 8);
  }
  console.log(users,"user")
 

  const handleLogin = (e) => {
  
   
     e.preventDefault();
    if(captcha !== captchaInput){
        alert("invalid captcha!");
        setCaptcha(generateCaptcha());
        return;
    }

if (email === "alice@example.com" && password === "12345678") {
      navigate("/admin");
      localStorage.setItem("user", "admin");
      setLoggedInUser(users?.name)
      console.log(users.name)
      
     } 
    else if(email===users.email && password === users.phone) {
      navigate("/reservation");
      localStorage.setItem("login", "true");
      setLoggedInUser(users?.name)
      console.log(users.name)
    }
     else{
       alert('invalid user and password!')
     }
    //   const user = users?.find((u) => u?.email === email && u?.phone === password  )
    //   console.log(email,password,users?.find((u) => u?.email === email && u?.phone === password),
    //   "test",user?.email === "alice@example.com" && user?.phone === "1234567890")
    // if(user){
    //   setLoggedInUser(user)
      // if( user?.email === "alice@example.com" && user?.phone === "1234567890"){
      //   navigate("/admin");
      //   localStorage.setItem("user", "admin");
       // localStorage.setItem("login", "true");
  //      }
  //  else{
  //   navigate("/reservation");
  //     localStorage.setItem("login", "true");
    
  //    console.log(user,"user")
  //    }
   //}
  

  // localStorage.setItem("username", loggedInUser?.name);
 


  };
  
  
  
  
  const handleForgot = () => {
    alert(`Reset link sent via ${method}`);
  };

  return (
    <div className="flex justify-center items-center h screen bg-grey-100">
      <div className="bg-white p-6 rounded-xl w-full max-w-sm">
        <h1 className="text-xl font-bold text-center mb-4">
          {showForgot ? "Forgot Password" : "Login"}
        </h1>
        <form onSubmit={handleLogin} className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            className="w-full p-2 border rounded"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          {!showForgot && (
            <>
              <input
                type="password"
                placeholder="Password"
                className="w-full p-2 border rounded"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <div className="flex justify-between items-center text-sm">
                <span>Captcha: {captcha}</span>
                <button
                  type="button"
                  onClick={() => setCaptcha(generateCaptcha())}
                  className="text-blue-500"
                >
                  Refresh
                </button>
              </div>
              <input type="text"
         placeholder="Enter Captcha"
         className="w-full p-2 border rounded"
         value={captchaInput}
         onChange={(e) => setCaptchaInput(e.target.value)} required />
            </>
          )}
          {showForgot ? (
            <>
              <select
                className="w-full p-2 border rounded"
                value={method}
                onChange={(e) => setMethod(e.target.value)}
              >
                <option value="email">Email</option>
                <option value="sms">SMS</option>
              </select>
              <button
                type="button"
                onClick={handleForgot}
                className="w-full bg-blue-500 text-white p-2 rounded"
              >
                Send Reset Link
              </button>
            </>
          ) : (
            <button
              type="submit"
              className="w-full bg-green-500 text-white p-2 rounded"
            >
              Login
            </button>
          )}
        </form>
        <div className="text-center mt-4">
          <button
            onClick={() => setShowForgot(!showForgot)}
            className="text-blue-500 text-sm"
          >
            {showForgot ? "Back to Login" : "Forgot Password ?"}
          </button>
        </div>
      </div>
    </div>
  );
};
export default Login;
