import { useState } from 'react'

function ListManager() {
    const [tasks, setTasks] = useState(['Zakupy', 'Nauka']);

    const addRandomTask = () => {
        const randomTasks = ["Sprzątanie", "Aktywność fizyczna", "Czytanie", "Gotowanie", "Prace domowe"];
    const newTask = randomTasks[Math.floor(Math.random() * randomTasks.length)];
    setTasks(prev => [...prev, newTask]); 
  };

    const addThreeTasks = () => {
        const randomTasks = ["Sprzątanie", "Aktywność fizyczna", "Czytanie", "Gotowanie", "Prace domowe"];
        const newTasks = [];
        for (let i = 0; i < 3; i++) {
            const task = randomTasks[Math.floor(Math.random() * randomTasks.length)];
            newTasks.push(task);
        }
        setTasks(prev => [...prev, ...newTasks]);
    };
    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            padding: '20px',
        }}
        >
            <p>
                Liczba zadań: <strong style={{ fontSize: '32px' }}>
                    {tasks.length}
                </strong>
            </p>

            <button onClick={addRandomTask}
                style={{ width: '100px', padding: '8px' }}>
                Dodaj losowe zadanie
            </button>
            <button onClick={addThreeTasks}
                style={{ width: '100px', padding: '8px' }}>
                Dodaj 3 zadania
            </button>

            <ul style={{ marginTop: '20px' }}>
                {tasks.map((task, index) => (
                    <li key={index}>{task}</li>
                ))}
            </ul>
        </div>
    )
}

export default ListManager