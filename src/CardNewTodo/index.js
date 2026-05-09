import React, { useContext } from 'react';
import { CreateTodoButton } from '../CreateTodoButton';
import { TodoContext } from '../TodoContext';
import image from './imgnewtask.png'
import image1 from './taskbrain.png'

function CardNewTodo() {
    const { setOpenModal } = useContext(TodoContext);
    return (
        <div className="container-fluid">
            <div className="card text-bg-warning mb-3">
                <div className="card-header text-danger fw-bolder fs-3 text-center">BUILD A NEW STINT </div>
                    <div className="card-body">
                        <div className="mb-3">
                            <img 
                            src={image1}
                            className="img-fluid rounded"
                            alt="Imagen ejemplo"
                            style={{ 
                                width: '140px', 
                                height: 'auto', 
                                marginTop: '20px', 
                                marginLeft: 'auto', 
                                marginRight: 'auto',
                                marginBottom: '40px', 
                                display: 'block'}}
                            />
                
                        </div>
                            <CreateTodoButton setOpenModal={setOpenModal} />
                            <img 
                            src={image}
                            className="img-fluid rounded"
                            alt="Imagen ejemplo"
                            style={{ 
                                width: '190px', 
                                height: 'auto', 
                                marginTop: '40px', 
                                marginLeft: 'auto', 
                                marginRight: 'auto', 
                                display: 'block'}}
                            />
                 
                </div>
            </div>
        </div>
    );
}


export { CardNewTodo };