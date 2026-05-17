import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [role, setRole] = useState("");

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [tasks, setTasks] = useState([]);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  // LOGIN
  const login = () => {

    if(username === "admin" && password === "1234"){

      setRole("admin");
      setIsLoggedIn(true);

    }else if(username === "user" && password === "1234"){

      setRole("user");
      setIsLoggedIn(true);

    }else{

      alert("Invalid Credentials");
    }
  };

  // FETCH TASKS
  const fetchTasks = async () => {

    const res = await axios.get("http://127.0.0.1:8000/tasks");

    setTasks(res.data);
  };

  useEffect(() => {

    if(isLoggedIn){
      fetchTasks();
    }

  }, [isLoggedIn]);

  // ADD TASK
  const addTask = async () => {

    await axios.post("http://127.0.0.1:8000/tasks", {
      title,
      description,
    });

    fetchTasks();

    setTitle("");
    setDescription("");
  };

  // DELETE TASK
  const deleteTask = async (id) => {

    await axios.delete(`http://127.0.0.1:8000/tasks/${id}`);

    fetchTasks();
  };

  // UPDATE STATUS
  const toggleStatus = (id) => {

    const updatedTasks = tasks.map((task) => {

      if(task.id === id){

        return {
          ...task,
          completed: !task.completed
        };
      }

      return task;
    });

    setTasks(updatedTasks);
  };

  // DASHBOARD COUNTS
  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(task => task.completed).length;

  const pendingTasks = totalTasks - completedTasks;

  // LOGIN PAGE
  if(!isLoggedIn){

    return(

      <div style={{
        minHeight:"100vh",
        display:"flex",
        justifyContent:"center",
        alignItems:"center",
        background:"linear-gradient(to right, #4e54c8, #8f94fb)"
      }}>

        <div style={{
          background:"white",
          padding:"40px",
          borderRadius:"20px",
          width:"350px",
          boxShadow:"0px 0px 20px rgba(0,0,0,0.3)"
        }}>

          <h1 style={{
            textAlign:"center",
            color:"#4e54c8"
          }}>
            Login
          </h1>

          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e)=>setUsername(e.target.value)}
            style={{
              width:"100%",
              padding:"12px",
              marginBottom:"20px",
              borderRadius:"10px"
            }}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
            style={{
              width:"100%",
              padding:"12px",
              marginBottom:"20px",
              borderRadius:"10px"
            }}
          />

          <button
            onClick={login}
            style={{
              width:"100%",
              padding:"12px",
              background:"#4e54c8",
              color:"white",
              border:"none",
              borderRadius:"10px",
              cursor:"pointer"
            }}
          >
            Login
          </button>

          <p style={{marginTop:"20px"}}>
            Admin: admin / 1234 <br/>
            User: user / 1234
          </p>

        </div>

      </div>
    );
  }

  return(

    <div style={{
      minHeight:"100vh",
      padding:"40px",
      background:"linear-gradient(to right, #4e54c8, #8f94fb)",
      fontFamily:"Arial"
    }}>

      <div style={{
        maxWidth:"1000px",
        margin:"auto",
        background:"white",
        borderRadius:"20px",
        padding:"40px"
      }}>

        <div style={{
          display:"flex",
          justifyContent:"space-between",
          alignItems:"center"
        }}>

          <div>
            <h1 style={{color:"#4e54c8"}}>
              Smart Task Manager
            </h1>

            <p>
              Logged in as: <b>{role}</b>
            </p>
          </div>

          <button
            onClick={()=>setIsLoggedIn(false)}
            style={{
              background:"red",
              color:"white",
              border:"none",
              padding:"10px 20px",
              borderRadius:"10px",
              cursor:"pointer"
            }}
          >
            Logout
          </button>

        </div>

        <hr/>

        {/* DASHBOARD */}

        <div style={{
          display:"flex",
          gap:"20px",
          marginBottom:"30px"
        }}>

          <div style={{
            flex:1,
            background:"#4e54c8",
            color:"white",
            padding:"20px",
            borderRadius:"15px"
          }}>
            <h2>Total Tasks</h2>
            <h1>{totalTasks}</h1>
          </div>

          <div style={{
            flex:1,
            background:"green",
            color:"white",
            padding:"20px",
            borderRadius:"15px"
          }}>
            <h2>Completed</h2>
            <h1>{completedTasks}</h1>
          </div>

          <div style={{
            flex:1,
            background:"orange",
            color:"white",
            padding:"20px",
            borderRadius:"15px"
          }}>
            <h2>Pending</h2>
            <h1>{pendingTasks}</h1>
          </div>

        </div>

        {/* ADD TASK */}

        {
          role === "admin" && (

            <div style={{marginBottom:"30px"}}>

              <input
                placeholder="Task Title"
                value={title}
                onChange={(e)=>setTitle(e.target.value)}
                style={{
                  width:"100%",
                  padding:"12px",
                  marginBottom:"20px",
                  borderRadius:"10px"
                }}
              />

              <textarea
                placeholder="Task Description"
                value={description}
                onChange={(e)=>setDescription(e.target.value)}
                rows="4"
                style={{
                  width:"100%",
                  padding:"12px",
                  marginBottom:"20px",
                  borderRadius:"10px"
                }}
              />

              <button
                onClick={addTask}
                style={{
                  background:"#4e54c8",
                  color:"white",
                  border:"none",
                  padding:"12px 20px",
                  borderRadius:"10px",
                  cursor:"pointer"
                }}
              >
                Add Task
              </button>

            </div>
          )
        }

        {/* TASKS */}

        {tasks.map((task)=>(

          <div
            key={task.id}
            style={{
              background:"#f5f5f5",
              padding:"20px",
              marginBottom:"20px",
              borderRadius:"15px"
            }}
          >

            <h3>{task.title}</h3>

            <p>{task.description}</p>

            <p>
              Status:
              {
                task.completed ? (
                  <span style={{color:"green"}}> Completed</span>
                ) : (
                  <span style={{color:"orange"}}> Pending</span>
                )
              }
            </p>

            <button
              onClick={()=>toggleStatus(task.id)}
              style={{
                background:"green",
                color:"white",
                border:"none",
                padding:"10px",
                borderRadius:"10px",
                marginRight:"10px",
                cursor:"pointer"
              }}
            >
              Toggle Status
            </button>

            {
              role === "admin" && (
                <button
                  onClick={()=>deleteTask(task.id)}
                  style={{
                    background:"red",
                    color:"white",
                    border:"none",
                    padding:"10px",
                    borderRadius:"10px",
                    cursor:"pointer"
                  }}
                >
                  Delete
                </button>
              )
            }

          </div>

        ))}

      </div>

    </div>
  );
}

export default App;