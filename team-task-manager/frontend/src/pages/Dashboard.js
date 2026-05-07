import React, { useEffect, useState } from 'react';

function Dashboard() {

  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');

  const fetchTasks = async () => {

    const res = await fetch('http://localhost:5000/api/tasks');

    const data = await res.json();

    setTasks(data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = async () => {

    if(title === '') return;

    await fetch('http://localhost:5000/api/tasks', {
      method: 'POST',
      headers: {
        'Content-Type':'application/json'
      },
      body: JSON.stringify({ title })
    });

    setTitle('');

    fetchTasks();
  };

  const updateStatus = async (id, status) => {

    await fetch(`http://localhost:5000/api/tasks/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type':'application/json'
      },
      body: JSON.stringify({ status })
    });

    fetchTasks();
  };

  return (

    <div style={{
      background:'#f4f4f4',
      minHeight:'100vh',
      padding:'30px',
      fontFamily:'Arial'
    }}>

      <div style={{
        maxWidth:'700px',
        margin:'auto',
        background:'white',
        padding:'20px',
        borderRadius:'10px',
        boxShadow:'0px 0px 10px lightgray'
      }}>

        <h1 style={{
          textAlign:'center'
        }}>
          Team Task Manager
        </h1>

        <div style={{
          display:'flex',
          gap:'10px',
          marginBottom:'20px'
        }}>

          <input
            value={title}
            onChange={(e)=>setTitle(e.target.value)}
            placeholder="Enter task"
            style={{
              flex:1,
              padding:'10px'
            }}
          />

          <button
            onClick={addTask}
            style={{
              background:'black',
              color:'white',
              border:'none',
              padding:'10px 20px',
              cursor:'pointer'
            }}
          >
            Add Task
          </button>

        </div>

        {
          tasks.map(task => (

            <div key={task.id} style={{
              border:'1px solid #ddd',
              padding:'15px',
              marginBottom:'15px',
              borderRadius:'8px'
            }}>

              <h3>{task.title}</h3>

              <p>Status: {task.status}</p>

              <button
                onClick={() =>
                  updateStatus(task.id, 'IN_PROGRESS')
                }
                style={{
                  marginRight:'10px',
                  background:'orange',
                  border:'none',
                  padding:'8px 15px'
                }}
              >
                In Progress
              </button>

              <button
                onClick={() =>
                  updateStatus(task.id, 'DONE')
                }
                style={{
                  background:'green',
                  color:'white',
                  border:'none',
                  padding:'8px 15px'
                }}
              >
                Done
              </button>

            </div>
          ))
        }

      </div>

    </div>
  );
}

export default Dashboard;