import { useEffect, useState } from 'react';
import './App.css';
import TaskForm from './Components/TaskForm';
import TaskList from './Components/TaskList';
import type {Task} from './types/task';


function App() {

  const [tasks, setTasks] = useState<Task[]>(() => {
    const stored = localStorage.getItem("tasks");
    return stored ? JSON.parse(stored) : [];
  });

  const Tasks_Key = "tasks";


  useEffect(() => {
    localStorage.setItem(Tasks_Key, JSON.stringify(tasks));
  }, [tasks]);
  
  function handleGetTask(description: string, deadline: string) {
    const newTask: Task = {
      id : Date.now(),
      description : description,
      deadline : deadline,
      done: false
    };

    setTasks((prev) => [...prev, newTask]);
  };

  function toggleTaskDone(id: number) {
    setTasks(prev => 
      prev.map(task => 
        task.id ===id
        ? {...task, done: !task.done} : task
      )
    );
  }

  function DeleteTask( id: number) {
    setTasks(prev => 
      prev.filter(task => task.id !==id)
    );
  }

  
  return (
    <div>
      <TaskForm onAddTask = {handleGetTask}/>
      <TaskList 
        tasks = {tasks}
        onToggle = {toggleTaskDone}
        onDelete={DeleteTask}
      />
    </div>
  )
}

export default App;
