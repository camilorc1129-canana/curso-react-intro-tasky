import React from "react";

function CreateTodoButton({ setOpenModal }) {
  return (
    <div className="d-flex justify-content-center w-100">
      <button 
        type="button" 
        className="btn btn-primary text-warning fw-bolder btn-lg" 
        style={{ position: 'relative', zIndex: 200 }}
        onClick={
            () => {
                setOpenModal(state => !state);
            }
        }
      >Create New Task</button>
    </div>
    
  );
}

export { CreateTodoButton };