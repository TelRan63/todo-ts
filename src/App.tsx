import {useCallback, useState} from 'react'
import './App.css'
import Task from "./components/Task.tsx";

function App() {
    const [tasks, setTasks] = useState<string[]>([]);

    console.log(`App rendered`)

    const deleteTask = useCallback((i: number) => setTasks(prevState => prevState.filter((_, index) => index !== i)), [])

    const editTask = useCallback((index: number, text: string) => {
        setTasks(prevState => {
            const newTasks = [...prevState];
            newTasks[index] = text;
            return newTasks;
        });
    }, []);

    const addTask = () => {
        setTasks(prevState => [...prevState, 'New task']);
    }

    return (
        <div className={'field'}>
            <button className={'btn new'} onClick={addTask}>Add task</button>
            {tasks.map((t, i) => <Task key={i + 1} index={i} edit={editTask} remove={deleteTask}>{t}</Task>)}
        </div>
    )
}

export default App
