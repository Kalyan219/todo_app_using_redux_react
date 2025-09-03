import React from 'react'
import { editTodo,deleteTodo } from './action';
import { useDispatch } from 'react-redux';

const Todo = ({id,title}) => {
    const [editMode, setEditMode] = React.useState(false);
    const [editTitle, setEditTitle] = React.useState(title);
    const dispatch = useDispatch();
    
    const handleTodo = () => {
        if (editTitle.trim()) {
          dispatch(editTodo({ id: id, title: editTitle }));
          setEditMode(false);
        }
      };
    const handleDelete = () => {
        dispatch(deleteTodo(id));
    }

  return (
    <div className='app-container mt-3'>
        {
            editMode?(
                <div className="form-group">
                    <input type="text" className="form-control" value={editTitle} onChange={(e) => setEditTitle(e.target.value)}/>
                    <button className="btn btn-secondary " onClick={() => handleTodo()}  >Save</button>
                    
                </div>
            ):(
                <li className='list-group-item'>
                    <p>{title}</p>
                    <div className="actions">
                        <button className='btn btn-warning btn-sm me-2' onClick={() => setEditMode(true)} >Edit</button>
                        <button className='btn btn-danger btn-sm' onClick={() => handleDelete()} >Delete</button>
                    </div>
                </li>
            )
        }
    </div>
  )
}

export default Todo