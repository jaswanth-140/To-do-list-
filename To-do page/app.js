const { useState } = React;

// Initial tasks data from JSON
const initialTasksData = [
  {
    id: 1,
    text: "Learn React Hooks",
    completed: true,
    createdAt: "2025-10-06T09:00:00Z"
  },
  {
    id: 2,
    text: "Build To-Do List App",
    completed: false,
    createdAt: "2025-10-06T10:30:00Z"
  },
  {
    id: 3,
    text: "Style with Tailwind CSS",
    completed: false,
    createdAt: "2025-10-06T11:15:00Z"
  }
];

function TodoApp() {
  const [tasks, setTasks] = useState(initialTasksData);
  const [inputValue, setInputValue] = useState('');
  const [filter, setFilter] = useState('all');

  // Add new task
  const addTask = (e) => {
    e.preventDefault();
    if (inputValue.trim() === '') return;

    const newTask = {
      id: Date.now(),
      text: inputValue.trim(),
      completed: false,
      createdAt: new Date().toISOString()
    };

    setTasks([...tasks, newTask]);
    setInputValue('');
  };

  // Toggle task completion
  const toggleTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  // Delete task
  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  // Filter tasks
  const getFilteredTasks = () => {
    switch (filter) {
      case 'active':
        return tasks.filter(task => !task.completed);
      case 'completed':
        return tasks.filter(task => task.completed);
      default:
        return tasks;
    }
  };

  const filteredTasks = getFilteredTasks();
  const completedCount = tasks.filter(task => task.completed).length;
  const activeCount = tasks.filter(task => !task.completed).length;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto max-w-2xl">
        {/* Header */}
        <div className="header-gradient text-center py-8 mb-8">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">
            📝 To-Do List
          </h1>
          <p className="text-slate-600">Stay organized and get things done</p>
        </div>

        {/* Task Counter */}
        <div className="task-counter flex justify-between items-center text-sm">
          <div className="flex gap-4">
            <span className="text-slate-600">
              Total: <strong>{tasks.length}</strong>
            </span>
            <span className="text-blue-600">
              Active: <strong>{activeCount}</strong>
            </span>
            <span className="text-green-600">
              Completed: <strong>{completedCount}</strong>
            </span>
          </div>
        </div>

        {/* Add Task Form */}
        <div className="add-task-form">
          <form onSubmit={addTask} className="flex gap-3">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="What needs to be done?"
              className="form-control flex-1 text-base"
            />
            <button
              type="submit"
              className="btn btn--primary px-6 whitespace-nowrap"
            >
              Add Task
            </button>
          </form>
        </div>

        {/* Filter Buttons */}
        <div className="flex justify-center gap-2 mb-6">
          <button
            onClick={() => setFilter('all')}
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
          >
            All ({tasks.length})
          </button>
          <button
            onClick={() => setFilter('active')}
            className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
          >
            Active ({activeCount})
          </button>
          <button
            onClick={() => setFilter('completed')}
            className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
          >
            Completed ({completedCount})
          </button>
        </div>

        {/* Task List */}
        <div className="task-list">
          {filteredTasks.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">
                {filter === 'completed' ? '🎉' : filter === 'active' ? '📋' : '✨'}
              </div>
              <h3 className="text-xl font-semibold mb-2">
                {filter === 'completed' 
                  ? 'No completed tasks yet'
                  : filter === 'active'
                  ? 'No active tasks'
                  : 'No tasks yet'
                }
              </h3>
              <p className="text-slate-500">
                {filter === 'completed'
                  ? 'Complete some tasks to see them here!'
                  : filter === 'active'
                  ? 'All tasks are completed! Great job! 🎉'
                  : 'Add your first task to get started'
                }
              </p>
            </div>
          ) : (
            <ul className="space-y-3">
              {filteredTasks.map((task) => (
                <li
                  key={task.id}
                  className="task-item flex items-center gap-4 p-4 bg-white rounded-lg border border-gray-200"
                >
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleTask(task.id)}
                    className="task-checkbox flex-shrink-0"
                  />
                  <span
                    className={`flex-1 text-base ${
                      task.completed
                        ? 'task-text-completed text-slate-500'
                        : 'text-slate-800'
                    }`}
                  >
                    {task.text}
                  </span>
                  <span className="text-xs text-slate-400 flex-shrink-0">
                    {new Date(task.createdAt).toLocaleDateString()}
                  </span>
                  <button
                    onClick={() => deleteTask(task.id)}
                    className="delete-btn btn btn--secondary btn--sm text-red-600 hover:text-red-700 hover:bg-red-50 flex-shrink-0"
                    title="Delete task"
                  >
                    🗑️
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {tasks.length > 0 && (
          <div className="text-center mt-8 text-sm text-slate-500">
            <p>
              {completedCount > 0 && (
                <>You've completed {completedCount} task{completedCount !== 1 ? 's' : ''}! </>
              )}
              {activeCount > 0 && (
                <>{activeCount} task{activeCount !== 1 ? 's' : ''} remaining.</>
              )}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

// Render the app
ReactDOM.render(<TodoApp />, document.getElementById('root'));