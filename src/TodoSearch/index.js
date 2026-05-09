import React from "react";
import { TodoContext } from "../TodoContext";

function TodoSearch() {
    const {
        searchValue,
        setSearchValue,
    } = React.useContext(TodoContext);

    return (
    <div className="row justify-content-center">
        <div className="col-12 col-md-8">
            <div className="input-group">
                <span className="input-group-text">🔍</span>
                <input 
                type="text" 
                className="form-control"  
                aria-label="Buscar"
                aria-describedby="basic-addon1"
                placeholder="Search..."
                value={searchValue}
                onChange={(event) => {
                    setSearchValue(event.target.value);    
                }}
                />

            </div>
        </div>
    </div>
    
        
    );
}


export { TodoSearch };