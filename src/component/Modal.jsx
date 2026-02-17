import React from "react";
const Modal = ({onClose,handleUpdate, children }) => {
   return (
    <div
      id="myModal"
      className="fixed inset-0 bg-gray-800 bg-opacity-50 flex items-center justify-center"
    >
      <div className="bg-white rounded-lg shadow-lg p-6 w-full">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold"></h2>
          <button id="closeModal" className="text-gray-500">
            &times;
          </button>
        </div>
        <div className="mt-4">{children}</div>
        <div className="mt-4 flex justify-end">
          <button
            id="closeModalFooter"
            className="px-4 py-2 mr-3  bg-green-500 text-white rounded"
            onClick={() => handleUpdate()}
          >
            Update
          </button>
          <button
            id="closeModalFooter"
            className="px-4 py-2 bg-red-500 text-white rounded"
            onClick={() => onClose()}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default Modal;
