import React, { useState, useEffect } from 'react';
import axios from 'axios';
import NavBar from './navbar';

const Todo = (props) =>{
    return(
    <tr className="d-flex">
         <td className="col-10">{props.todo}</td> 
    <td className="col-2" style={{ textAlign: 'right' }}>
    <button onClick={() => props.editTodo(props.keyt, props.todo)}>edit</button>{' '}
      <button onClick={() => {
        props.deleteTodo(props.keyt);
      }}>delete</button> 
    </td>
   
    </tr>
    )
}
export default function SimpleTodoList(){
    const[todos, setTodoList] = useState([]);
    useEffect(() => {
        axios
        .get('https://newbackend-6tf4.onrender.com/api/tasks/')
        .then((response)=>{
            setTodoList(response.data)
        })
        .catch((error)=> {
            console.log(error);
        })
    },[]);
    
    const deleteTodo = (id) =>{
      axios
      .delete('https://newbackend-6tf4.onrender.com/api/tasks/delete/' + id)
      .then((response) =>{
        console.log(response.data);
      })
      
      setTodoList(todos.filter((p)=> p._id  !== id));
    }
    const handleEdit = async (id, currentActivity) => {
      const newActivity = prompt('Edit task:', currentActivity);
      if (!newActivity || newActivity === currentActivity) return;
    
      try {
        const res = await fetch(`https://newbackend-6tf4.onrender.com/api/tasks/update/${id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ activity: newActivity }),
        });
    
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
    
       
        setTodoList((prevTodos) =>
          prevTodos.map((todo) =>
            todo._id === id ? { ...todo, activity: newActivity } : todo
          )
        );
      } catch (err) {
        alert('Failed to edit task');
        console.error(err);
      }
    };
    return(
        <div>
          <NavBar />
        <h3>Logged Todos</h3>
        <table className="table">
          <thead className="thead-light">
            <tr>
              <th>Activity</th> 
            </tr>
          </thead>
          <tbody>
            {todos.map((todo) => { 
              return <Todo todo={todo.activity} key={todo._id} keyt={todo._id} deleteTodo= {deleteTodo} editTodo={handleEdit}/>; 
              
            })}
          </tbody>
        </table>
      </div>
    )
}