import React from "react";
import { TodoContext } from "../TodoContext";


function TodoCounter() {
    const {
        completedTodos,
        totalTodos,

    } = React.useContext(TodoContext);

    return (
        <h1 
        className="display-1 display-md-2 display-lg-3 text-center text-success fs-3 fw-bolder bg-warning p-2"
        style={{borderRadius: 16}}
        >
            TASKS completed {completedTodos} of {totalTodos}
        </h1>
    );
}

export { TodoCounter };