import React from "react";



const UserDetailModal = ({selectedUser,setSelectedUser, setOpen,onUpdate }) =>{
   const handleRole = (e) => {
    setSelectedUser({...selectedUser,role:e.target.value})
   }
   const handleStatus = (e) => {
    setSelectedUser({...selectedUser, status:e.target.value})
    console.log(selectedUser?.status,"ff")
   }

    
  
 const handleUpdate = () => {
    onUpdate(selectedUser)
    
  
 }

    
    return (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
          <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-md relative">
            <button onClick={()=> setOpen(false)} className="absolute top-2 right-2 text-grey-500">&times;</button>
              <h2 className="text-xl font-bold mb-4"> User  Details</h2>
              <p><strong>Name:</strong>{selectedUser?.name}</p>
              <p><strong>Email:</strong>{selectedUser?.email}</p>
              <p><strong>Phone No:</strong>{selectedUser?.phone}</p>
              <p><strong>Role:</strong>{selectedUser?.role}</p>
            <p><strong>Account Created:</strong>{selectedUser?.createdAt}</p>
              <div className="mt-4">
                <label className="block mb-1 font-semibold">Role:</label>
                <select value={selectedUser?.role} onChange={(e)=>handleRole(e)} className="border rounded p-1 w-full">
               <option value="admin" >Admin</option>
               <option value="manager" >Manager</option>
               <option value="user" >User</option>
               </select>
               <label className="block mb-1 font-semibold">Status:</label>
                <select value={selectedUser?.status} onChange={(e)=> handleStatus(e)} className="border rounded p-1 w-full">
               <option value="active" >Active</option>
               <option value="Blocked" >Blocked</option>
               </select>
              </div>
              <div className="mt-4 flex justify-between items-center">
               
                <button className="bg-green-600 text-white px-4 py-2 rounded"
                onClick={()=> handleUpdate()}>Update</button>
              </div>
              
            </div>

        </div>
      );

}

export default UserDetailModal;