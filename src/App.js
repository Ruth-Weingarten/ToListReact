import React, { useEffect, useState } from 'react';
import service from './service.js';
import './styles/base.css';
import './styles/todos.css';

function App() {
  const [newTodo, setNewTodo] = useState("");
  const [todos, setTodos] = useState([]);

  async function getTodos() {
    const todos = await service.getTasks();
    setTodos(todos);
  }

  async function createTodo(e) {
    e.preventDefault();
    await service.addTask(newTodo);
    setNewTodo("");//clear input
    await getTodos();//refresh tasks list (in order to see the new one)
  }

  async function updateCompleted(todo, isComplete) {
    await service.setCompleted(todo.id, isComplete);
    await getTodos();//refresh tasks list (in order to see the updated one)
  }

  async function deleteTodo(id) {
    await service.deleteTask(id);
    await getTodos();//refresh tasks list
  }

  useEffect(() => {
    getTodos();
  }, []);

  return (
    <main className="page">
      <header className="page-header">
        <h1 className="page-title">המשימות שלי</h1>
        <p className="page-lead">כותבים משימה, מסמנים כשהיא נעשתה, ומוחקים את מה שכבר לא צריך.</p>
      </header>
      <section className="sheet">
        <form className="add-form" onSubmit={createTodo}>
          <input className="field-input" aria-label="משימה חדשה" placeholder="מה צריך לעשות?" value={newTodo} onChange={(e) => setNewTodo(e.target.value)} />
          <button className="button" type="submit">הוספה</button>
        </form>
        <ul className="task-list">
          {todos.map(todo => {
            return (
              <li className={todo.isComplete ? "task is-done" : "task"} key={todo.id}>
                <div className="task-row">
                  <input className="task-check" type="checkbox" aria-label="סימון המשימה כבוצעה" defaultChecked={todo.isComplete} onChange={(e) => updateCompleted(todo, e.target.checked)} />
                  <span className="task-name">{todo.name}</span>
                  <button className="task-delete" aria-label="מחיקת המשימה" onClick={() => deleteTodo(todo.id)}>×</button>
                </div>
              </li>
            );
          })}
        </ul>
      </section>
    </main>
  );
}


export default App;