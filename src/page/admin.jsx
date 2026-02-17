import React, { useEffect, useState } from "react";

import Modal from "../component/Modal";
import { Calender } from "../component/calender";
import axios from "axios";


const AdminPage = ({buses,setBuses, users}) => {
//const[userDetails, setUserDetails] =useState([])

    // const fetchUsers = async() => {
    //     const response = await axios.get('https://jsonplaceholder.typicode.com/users')
    //     setUserDetails(response?.data)
    // }
    // useEffect(()=>{fetchUsers()},[])
  
 const [newBus, setNewBus] = useState({
    name: "",
    from: "",
    to: "",
    time: "",
    busNumber: "",
    driver: "",
    image: "",
    reviews: [],
    date:new Date().toDateString()
  });
  const [editBus, setEditBus] = useState({
    name: "",
    from: "",
    to: "",
    time: "",
    busNumber: "",
    driver: "",
    image: "",
    reviews: [],
    date:new Date().toDateString()
  });
  const [open, setOpen] = useState(false);
  const [editingIndex, setEditingIndex] = useState(null);

  const handleInputChange = (e) => {
    setNewBus({ ...newBus, [e.target.name]: e.target.value });
  };
  const handleUpdateChange = (e) => {
    
    setEditBus({ ...editBus, [e.target.name]: e.target.value });
  };

  const addBus = () => {
    if (newBus.name && newBus.from && newBus.to && newBus.time) {
      const updated = [
        ...buses,
        {
          id: Date.now(),
          image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYeRNunO0ye_ZAEM-v1gvjQ-UMz4oGUKwChQ&s",
          reviews: [],
          ...newBus,
        },
      ];
      setBuses(updated);
      setNewBus({
        name: "",
        from: "",
        to: "",
        time: "",
        busNumber: "",
        driver: "",
        image: "",
        reviews: [],
      });
    }
  };

  const handleEditBus = (index) => {
    setOpen(true)
    setEditingIndex(index)
    setEditBus({...buses[index]})
  };

  const deleteBus = (index) => {
    const updated = [...buses];
    if(window.confirm('are you sure you want to delete this bus?')){
    updated.splice(index, 1);

    setBuses(updated);
    }
  };
  const handleupdateBus = () => {
    if(editBus.busNumber && editBus.name && editBus.from && editBus.to && editBus.time)
   { const updatedBuses = [...buses];
    updatedBuses[editingIndex] = editBus;
    setBuses(updatedBuses);
    setEditingIndex(null);
    setNewBus({
      name: "",
      from: "",
      to: "",
      time: "",
      busNumber: "",
      driver: "",
      image: "",
      reviews: [],
    });
    setOpen(false)}
  };

  return (
    <div className="p-8 bg-white-400">
       
      {open && (
        <Modal isOpen={open} onClose={setOpen} handleUpdate={handleupdateBus}>
        <div className="grid grid-cols-4 gap-4">
                    <input name='name'
                        value={editBus.name}
                        onChange={handleUpdateChange}
                        placeholder="Bus name"
                        className="border p-2 rounded" />
                    <input name='from'
                        value={editBus.from}
                        onChange={handleUpdateChange}
                        placeholder="from"
                        className="border p-2 rounded" />
                    <input name='to'
                        value={editBus.to}
                        onChange={handleUpdateChange}
                        placeholder="To"
                        className="border p-2 rounded" />
                    <input name='time'
                        value={editBus.time}
                        onChange={handleUpdateChange}
                        placeholder="Time"
                        className="border p-2 rounded" />
                    <input name='busNumber'
                        value={editBus.busNumber}
                        onChange={handleUpdateChange}
                        placeholder="Bus Number"
                        className="border p-2 rounded" />
                    <input name='driver'
                        value={editBus.driver}
                        onChange={handleUpdateChange}
                        placeholder="Driver(optional)"
                        className="border p-2 rounded" />
                    <div>
                        <Calender selected={editBus.date} onSelect={(e)=>setEditBus({...editBus,['date']:e.toDateString()})} />
                    </div>
                    </div>
        </Modal>
      )}
      <div>
  
      <h1 className="text-2xl font-bold text-center">Admin Dashboard</h1>
      <h2 className="text-xl font-bold mb-2">Welcome <span className="text-green-600">{users[0]?.name}</span> </h2>
      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-2">Add/ Edit Bus</h2>
        <div className="grid grid-cols-4 gap-4">
          <input
            name="name"
            value={newBus.name}
            onChange={handleInputChange}
            placeholder="Bus name"
            className="border p-2 rounded"
          />
          <input
            name="from"
            value={newBus.from}
            onChange={handleInputChange}
            placeholder="from"
            className="border p-2 rounded"
          />
          <input
            name="to"
            value={newBus.to}
            onChange={handleInputChange}
            placeholder="To"
            className="border p-2 rounded"
          />
          <input
            name="time"
            value={newBus.time}
            onChange={handleInputChange}
            placeholder="Time"
            className="border p-2 rounded"
          />
          <input
            name="busNumber"
            value={newBus.busNumber}
            onChange={handleInputChange}
            placeholder="Bus Number"
            className="border p-2 rounded"
          />
          <input
            name="driver"
            value={newBus.driver}
            onChange={handleInputChange}
            placeholder="Driver(optional)"
            className="border p-2 rounded"
          />
          <div>
            <Calender selected={newBus.date} onSelect={(e)=>setNewBus({...newBus,['date']:e.toDateString()})} />
          </div>
        </div>
        <div className="mt-4">
          {editingIndex !== null ? (
            <button
              onClick={handleupdateBus}
              className="mt-4 bg-blue-600 text-white px-4 py-2 rounded"
            >
              update Bus
            </button>
          ) : (
            <button
              onClick={addBus}
              className="mt-4 bg-blue-600 text-white px-4 py-2 rounded"
            >
              Add Bus
            </button>
          )}
        </div>
      </div>
      </div>
      <div className="bg-gray-500 text-white rounded-xl shadow-md p-4 ">
        <h3 className="text-lg font-semibold mb-2">Bus Details</h3>
        <div className="space-y-4">
          {buses.map((bus, index) => (
            <>
              <div
                key={index}
                className="border p-3 rounded flex flex-col md:flex-row md:justify-between md:items-center gap-4"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={bus.image}
                    alt="Bus"
                    className="w-24 h-24 object-cover rounded"
                  />
                </div>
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
              <div className="space-x-2">
                <button className="bg-yellow-400 text-white hover:bg-yellow-500 px-5 rounded-3xl" onClick={() => handleEditBus(index)}>Edit</button>
                <button className="bg-red-400 text-white hover:bg-red-500 px-5 rounded-3xl" onClick={() => deleteBus(index)}>Delete</button>
              </div>
            </>
          ))}
        </div>
      </div>

      {buses.length === 0 && <p>no buses added yet.</p>}
    </div>
  );
};
export default AdminPage;
