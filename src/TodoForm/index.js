import React from "react";
import './TodoForm.css';
import { TodoContext } from "../TodoContext";

function TodoForm () {
    const {
        addTodo,
        setOpenModal,
    } = React.useContext(TodoContext);
    const [newTodoValue, setNewTodoValue] = React.useState('');

    const onSubmit = (event) => {
        event.preventDefault();
        addTodo(newTodoValue);
        setOpenModal(false);
    };
    const onCancel = () => {
        setOpenModal(false);
    };
    const onChange = (event) => {
        setNewTodoValue(event.target.value);
    };  

    return (
        <form onSubmit={onSubmit}>
            <label> <strong>CREAT A NEW TASK</strong></label>
            <textarea 
                placeholder="Tasky is wating a new task"
                value={newTodoValue}
                onChange={onChange}
                required
            />
            <div className="todoForm-buttonContainer">
                <button
                type="button" 
                className=" todoForm-button todoForm-button--cancel"
                onClick={onCancel}
                >CANCEL</button>
            
                <button 
                type="submit"
                className=" todoForm-button todoForm-button--add"
                >CREATE</button>

            </div>
        </form>
    )    
}

export { TodoForm };