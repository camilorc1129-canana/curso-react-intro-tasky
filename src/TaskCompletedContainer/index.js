/*import'./TaskCompletedContainer.css'*/
function TaskCompletedContainer({children}) {
    return (
        <div className="col-12 col-md-5 text-white p-5 m-2 rounded ms-auto ">
            <div>
                {children}    
            </div>
        </div>
    );
}

export { TaskCompletedContainer };