/*import './NewTodoContainer.css'*/
function NewTodoContainer({children}) {
    return (
        <div className="col-12 col-md-5 text-white p-5 m-2 rounded" style={{ minHeight: '400px' }}>
            <div>
                {children}
            </div>    
        </div>
                
    );
}

export { NewTodoContainer };