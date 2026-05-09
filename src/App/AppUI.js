import React from 'react';

import { NewTodoContainer } from '../NewTodoContainer';
import { CardNewTodo } from '../CardNewTodo';
import { TaskCompletedContainer } from '../TaskCompletedContainer';
import { TodoCounter } from '../TodoCounter';
import { TodoSearch } from '../TodoSearch';
import { TodoList } from '../TodoList';
import { TodoItem } from '../TodoItem';

import { TodosLoading } from '../TodosLoading';
import { TodosError } from '../TodosError';
import { EmptyTodos } from '../EmptyTodos';
import { TodoContext } from '../TodoContext';
import { Modal } from '../Modal';
import { TodoForm } from '../TodoForm';

function AppUI() {
  const {
      loading,
      error,
      searchedTodos,
      completeTodo,
      deleteTodo,
      openModal,    
    } = React.useContext(TodoContext);

    return (
    <React.Fragment>
      <nav className="navbar navbar-expand-lg bg-success shadow-sm">
        <div className="container">
          <a className="navbar-brand fw-bold text-warning fs-4" href="#home">
            Tasky
          </a>

          {/* Botón para menú responsive en móvil */}
        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <a className="nav-link text-warning fs-6 fw-bolder" href="#home">Home</a>
              </li>
              <li className="nav-item">
                <a className="nav-link text-warning fs-6 fw-bolder" href="#home">Tasks</a>
              </li>
              <li className="nav-item">
                <a className="nav-link text-warning fs-6 fw-bolder" href="#home">Contact</a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <div className="container min-vh-100 d-flex align-items-center">
        <div className="row w-100">
          <NewTodoContainer>
            <CardNewTodo />
          </NewTodoContainer>

          <TaskCompletedContainer>
            <TodoCounter />
            <TodoSearch />
              <TodoList>
                {loading && <TodosLoading/>}
                {error && <TodosError/>}
                {(!loading && searchedTodos.length === 0) && <EmptyTodos/>} 

                {searchedTodos.map(todo => (
                <TodoItem 
                    key={todo.text}
                    text={todo.text}
                    completed={todo.completed}
                    onComplete ={ () => completeTodo(todo.text)}
                    onDelete = { () => deleteTodo(todo.text)}
                />
              ))}
              </TodoList>

              {openModal && (
                <Modal>
                  <TodoForm />
                </Modal>
              )}
          </TaskCompletedContainer>
        </div>
      </div>
    </React.Fragment>
  );
}

export { AppUI };