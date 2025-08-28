import React, { useReducer, useEffect, useState } from 'react';
import './Ex8.css';

interface Todo {
  id: string;
  text: string;
}

interface TodoState {
  todos: Todo[];
}

type TodoAction =
  | { type: 'ADD_TODO'; payload: Todo }
  | { type: 'DELETE_TODO'; payload: string }
  | { type: 'LOAD_TODOS'; payload: Todo[] };

const initialState: TodoState = {
  todos: []
};

function todoReducer(state: TodoState, action: TodoAction): TodoState {
  switch (action.type) {
    case 'ADD_TODO':
      return {
        ...state,
        todos: [...state.todos, action.payload]
      };
    case 'DELETE_TODO':
      return {
        ...state,
        todos: state.todos.filter(todo => todo.id !== action.payload)
      };
    case 'LOAD_TODOS':
      return {
        ...state,
        todos: action.payload
      };
    default:
      return state;
  }
}

const saveTodosToStorage = (todos: Todo[]) => {
  localStorage.setItem('todos', JSON.stringify(todos));
};

const loadTodosFromStorage = (): Todo[] => {
  const stored = localStorage.getItem('todos');
  return stored ? JSON.parse(stored) : [];
};

const Ex8 = () => {
  const [state, dispatch] = useReducer(todoReducer, initialState);
  const [newTodo, setNewTodo] = useState('');

  useEffect(() => {
    const storedTodos = loadTodosFromStorage();
    dispatch({ type: 'LOAD_TODOS', payload: storedTodos });
  }, []);

  useEffect(() => {
    saveTodosToStorage(state.todos);
  }, [state.todos]);

  const handleAddTodo = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTodo.trim()) {
      const todo: Todo = {
        id: Date.now().toString(),
        text: newTodo.trim()
      };
      
      dispatch({ type: 'ADD_TODO', payload: todo });
      setNewTodo('');
    }
  };

  const handleDeleteTodo = (id: string) => {
    const confirmDelete = window.confirm('Bạn có chắc chắn muốn xóa công việc này?');
    if (confirmDelete) {
      dispatch({ type: 'DELETE_TODO', payload: id });
    }
  };

  return (
    <div className="todo-app">
      <div className="todo-container">
        {/* Input Field */}
        <form onSubmit={handleAddTodo} className="add-todo-form">
          <input
            type="text"
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            placeholder="Nhập tên công việc"
            className="todo-input"
            required
          />
        </form>

        <div className="todo-list">
          {state.todos.map(todo => (
            <div key={todo.id} className="todo-item">
              <span className="todo-text">{todo.text}</span>
              <button
                onClick={() => handleDeleteTodo(todo.id)}
                className="delete-btn"
              >
                Xóa
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Ex8;