import React, { useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';
import { motion, AnimatePresence } from 'framer-motion';

// Default 10 ta kunlik vazifa
const defaultTasks = [
  { text: 'Ertalabki mashqlarni bajarish', status: 'pending', createdAt: new Date().toISOString() },
  { text: 'Ish rejalarini tuzish', status: 'pending', createdAt: new Date().toISOString() },
  { text: 'Kitob o‘qish (30 daqiqa)', status: 'pending', createdAt: new Date().toISOString() },
  { text: 'E-pochtani tekshirish va javob berish', status: 'pending', createdAt: new Date().toISOString() },
  { text: 'Obed tayyorlash', status: 'pending', createdAt: new Date().toISOString() },
  { text: 'Do‘stlar bilan uchrashuv', status: 'pending', createdAt: new Date().toISOString() },
  { text: 'Yangi loyiha g‘oyalarini yozish', status: 'pending', createdAt: new Date().toISOString() },
  { text: 'Sport zaliga borish', status: 'pending', createdAt: new Date().toISOString() },
  { text: 'Uy tozalash', status: 'pending', createdAt: new Date().toISOString() },
  { text: 'Kechki rejalarni ko‘rib chiqish', status: 'pending', createdAt: new Date().toISOString() },
];

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState('');

  // Tasklarni yuklash va default tasklarni qo'shish
  useEffect(() => {
    const storedTasks = localStorage.getItem(`tasks_${user.username}`);
    if (storedTasks) {
      setTasks(JSON.parse(storedTasks));
    } else {
      setTasks(defaultTasks);
      localStorage.setItem(`tasks_${user.username}`, JSON.stringify(defaultTasks));
    }
  }, [user.username]);

  // Yangi task qo'shish
  const addTask = (e) => {
    e.preventDefault();
    if (newTask.trim()) {
      const updatedTasks = [...tasks, { text: newTask, status: 'pending', createdAt: new Date().toISOString() }];
      setTasks(updatedTasks);
      localStorage.setItem(`tasks_${user.username}`, JSON.stringify(updatedTasks));
      setNewTask('');
    }
  };

  // Task statusini o'zgartirish
  const toggleStatus = (index, newStatus) => {
    const task = tasks[index];
    if (task.status === 'done') return; // Bajarilgan task o'zgartirilmaydi

    const updatedTasks = tasks.map((t, i) =>
      i === index ? { ...t, status: newStatus } : t
    );
    setTasks(updatedTasks);
    localStorage.setItem(`tasks_${user.username}`, JSON.stringify(updatedTasks));
  };

  // Logout funksiyasi
  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="dashboard-container">
      <motion.div
        className="dashboard-content"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <h2>Xush kelibsiz, {user.name}!</h2>
        <motion.button
          onClick={handleLogout}
          className="logout-btn"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Chiqish
        </motion.button>

        {/* Task qo'shish formasi */}
        <form onSubmit={addTask} className="task-form">
          <motion.input
            type="text"
            placeholder="Yangi vazifa qo'shish (masalan, Loyihani tugatish)"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            className="task-input"
            initial={{ width: 0 }}
            animate={{ width: '100%' }}
            transition={{ duration: 0.5 }}
          />
          <motion.button
            type="submit"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="add-task-btn"
          >
            Qo'shish
          </motion.button>
        </form>

        {/* Tasklar ro'yxati */}
        <ul className="task-list">
          <AnimatePresence>
            {tasks.map((task, index) => (
              <motion.li
                key={index}
                className={`task-item ${task.status}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                <div className="task-content">
                  <span className="task-text">{task.text}</span>
                  <span className="task-date">
                    {new Date(task.createdAt).toLocaleDateString('uz-UZ', {
                      day: '2-digit',
                      month: 'long',
                      year: 'numeric',
                    })}
                  </span>
                </div>
                <div className="task-actions">
                  {task.status === 'done' ? (
                    <span className="checkmark">✔</span>
                  ) : (
                    <>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => toggleStatus(index, 'done')}
                        className="done-btn"
                        disabled={task.status === 'done'}
                      >
                        Bajarildi ✔
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => toggleStatus(index, task.status === 'failed' ? 'pending' : 'failed')}
                        className="fail-btn"
                        disabled={task.status === 'done'}
                      >
                        {task.status === 'failed' ? 'Qayta' : 'Bajarilmadi ❌'}
                      </motion.button>
                    </>
                  )}
                </div>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </motion.div>
    </div>
  );
};

export default Dashboard;