function TodoList({children}) {
    return (
        <ul 
        className="row justify-content-center"
        >
            {children}    
        </ul>
    );
}


export { TodoList };