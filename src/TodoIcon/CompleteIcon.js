import React from "react";
import { TodoIcon } from './';

function CompleteIcon({ completed, onComplete }) {
    return (
        <TodoIcon
            type="check"
            color={completed ? 'blue' : 'white'}
            onClick={onComplete}
        />
    )
}

export { CompleteIcon };