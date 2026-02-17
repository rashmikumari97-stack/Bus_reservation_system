import React ,{ useState } from "react";
import UserDetailModal from "../component/userDetailModal";



const Users = ({users, setUsers}) => {
 
  const[selectedUser, setSelectedUser] =useState(null)
  const [open, setOpen] = useState(false);
 
  console.log(selectedUser, "ddd")
  const onView = (user) =>{
    setSelectedUser(user)
    setOpen(true)

  }
  const handleUpdate = (selectedUser) => {
    console.log(selectedUser,"select")
    setUsers((prevUsers) => prevUsers.map((user) =>
         user.email === selectedUser.email ? selectedUser : user))
    setOpen(false)
   }
  const handleDelete = (index) =>{
    const updatedUser = [...users]

    if(window.confirm('are you sure you want to delete this bus?')){
      updatedUser.splice(index, 1);
  console.log(index,"jj")
      setUsers (updatedUser)
      console.log(updatedUser,"update")
      }
   

  }
  
  return (
    
  <>
    
    {
  open && <UserDetailModal  users={users} onUpdate={handleUpdate} selectedUser={selectedUser} setSelectedUser={setSelectedUser} setOpen={setOpen}  />
 }  
      <div  className="bg-yellow-700 text-white  shadow-md p-4">
      <table className="min-w-full border text-sm">
      <thead className="bg-grey-100">
        <tr>
          <th className="border p-2">Name</th>
          <th className="border p-2">Email</th>
          <th className="border p-2">Phone No</th>
          <th className="border p-2">Role</th>
          <th className="border p-2">Status</th>
          <th className="border p-2">Actions</th>
        </tr>
      </thead>
      <tbody>
        {users?.map((user, index) =>
        <tr key ={index}
        className="hover:bg-grey-50">
          <td className="border p-2">{user.name}</td>
          <td className="border p-2">{user.email}</td>
          <td className="border p-2">{user.phone}</td>
          <td className="border p-2">{user.role}</td>
          <td className="border p-2">{user.status}</td>
          <td className="border p-2">
          <button className="bg-blue-400 text-white hover:bg-blue-500 px-5 rounded-xl" 
          onClick={()=>onView(user)}>View</button>
          <button className="bg-red-400 text-white ml-2 hover:bg-red-500 px-5 rounded-xl" 
          onClick={()=>handleDelete(index)}>Delete</button>
          </td>

        </tr>)}
      </tbody>
    </table>
</div> 
 </>
    
    );
};
export default Users;
