
import {useEffect, useState} from "react";

const API_URL = 'http://localhost:8000'
export default function App(){

    const [title, setTitle] = useState("");
    const [tasks, setTasks] = useState([]);


    useEffect(async () =>{
        const res = await fetch(`${API_URL}/task`)
        .then((res)=>res.json())
        .then((data) => setTasks(data))
        .catch((err)=>console.error("error fetch"))
    }, [])

    const handleAddTask = async () =>{



    }
    return (
        <div>
            <h1>Task Manager</h1>
            <div>
                <input
                    placeholder="New task"
                    value={title}
                    onChange={(e)=> setTitle()}
                />
            </div>
            <button
            onClick={handleAddTask}>
                Add task
            </button>
        </div>
    )
}