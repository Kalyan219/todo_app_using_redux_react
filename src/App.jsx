import React, { useState } from 'react'

import { useDispatch} from 'react-redux'
import {addTodo} from './action'
import TodoList from './TodoList';
import './index.css'

const App = () => {
  const dispatch = useDispatch();
  const [todoTitle, setTodoTitle] = useState('');
  const handleTodo = () => {
    if(todoTitle.trim()){
      const newTodo = {
        title: todoTitle,
      }
      dispatch(addTodo(newTodo));
      setTodoTitle(''); 
    }
  }
  return (
    <div className='container  mt-5 w-50'>
      
        <h3 className='text-primary text-center'>Todo App using Redux React</h3>
        <div className="input-group">
          <input type="text" 
              value={todoTitle} 
              className="form-control" 
              placeholder="Enter your todo" 
              
              onChange={(e) => setTodoTitle(e.target.value)}
          />
          <button className="btn btn-primary" onClick={() => handleTodo()} >Add Todo</button>
        </div>
        
      <TodoList />
    </div>
  )
}

export default App