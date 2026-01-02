import './TaskList.css';
import type {Task} from '../types/task';

type Props = {
  tasks: Task[];
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
};

function TaskList ({tasks, onToggle, onDelete} : Props) {
    return (
        <>
          <div className="container">
            <h2>Tasks list</h2>
            {tasks.map((task) => (
            <div className='container-section' key={task.id}>
                <div className='checkbox-field'>
                    <input type="checkbox"
                      checked = {task.done}
                      onChange={() => onToggle(task.id)}
                    />
                </div>
                <div className="description-deadline">
                    <p className= {`description-field ${task.done ? "completed" : ""}`}>{task.description}</p>
                    <div className='date-status'>
                        <small className="deadline-value">{task.deadline}</small>
                        <span className={task.done ? "done" : "not-done"}>
                            {task.done ? "Done" : "Not Done"}
                        </span>
                    </div>
                </div>
                <div className="cancel-icon">
                    <span onClick={() => onDelete(task.id)}>x</span>
                </div>
            </div>
            ))}
          </div>
        </>
    )
}

export default TaskList;