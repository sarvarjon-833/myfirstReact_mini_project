import { useState } from 'react';
import './TaskForm.css';

type Props = {
    onAddTask : (description: string, deadline: string) => void
};

function TaskForm ({onAddTask} : Props) {
    const [description, setDescription] = useState('');
    const [deadline, setDeadline] = useState('');
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (description.trim() === "" || deadline === "") {
            alert("iltimos , maydonni to'ldiring");
            return;
        }

        onAddTask(description, deadline);

        setDescription("");
        setDeadline("");
    }
    return (
        <form className="task-form" onSubmit={handleSubmit} >
            <h2> <span className="plus-icon">+</span> Add New Task</h2>
            <p>Enter a task name and a deadline for your given task</p>

            <div className="task-description">
                <h3>Task description</h3>
                <textarea 
                   className="description-input"
                   placeholder="Write description for your task"
                   spellCheck = {false}
                   value={description}
                   onChange={(e) => setDescription(e.target.value)}
                />
            </div>

            <div className="task-submit">
                <h3>Deadline</h3>
                <div className="deadline-line">
                    <input 
                       className="description-input deadline-input"
                       type="date" 
                       value={deadline}
                       onChange={(e) => setDeadline(e.target.value)}
                    />
                    <button type='submit' className="add-btn"> + Add Task</button>
                </div>
            </div>

        </form>
    )
}

export default TaskForm;