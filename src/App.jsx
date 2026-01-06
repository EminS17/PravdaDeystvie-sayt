import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./App.css";

const truthQuestions = [
  "Какой самый неловкий момент случился с тобой на публике?",
  "Кто твоя тайная симпатия?",
  "Какой твой самый постыдный секрет?",
  "Что бы ты сделал, если бы стал невидимым?",
  "Чего ты боишься больше всего?",
];

const dareActions = [
  "Танцуй 1 минуту без музыки",
  "Сделай 20 отжиманий",
  "Позволь кому-то написать что угодно в твоих соцсетях",
  "Спой песню",
  "Сделай комплимент каждому в комнате",
];

export default function App() {
  const [task, setTask] = useState("");
  const [type, setType] = useState(null);
  const [loading, setLoading] = useState(false);

  const generate = (taskType) => {
    setLoading(true);
    setType(taskType);

    setTimeout(() => {
      const list = taskType === "truth" ? truthQuestions : dareActions;
      setTask(list[Math.floor(Math.random() * list.length)]);
      setLoading(false);
    }, 500);
  };

  return (
    <div className="app">
      <div className="container">
        <h1>Правда или Действие</h1>
        <p className="subtitle">Выбери свою судьбу!</p>

        <div className="card">
          <AnimatePresence mode="wait">
            {loading ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, rotate: 360 }}
                exit={{ opacity: 0 }}
                className="loader"
              >
                🎲
              </motion.div>
            ) : task ? (
              <motion.div
                key={task}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
              >
                <span className={`badge ${type}`}>
                  {type === "truth" ? "💭 Правда" : "🔥 Действие"}
                </span>
                <p className="task">{task}</p>
              </motion.div>
            ) : (
              <p className="placeholder">
                Нажми на кнопку, чтобы начать игру
              </p>
            )}
          </AnimatePresence>
        </div>

        <div className="buttons">
          <button className="truth" onClick={() => generate("truth")}>
            💭 Правда
          </button>
          <button className="dare" onClick={() => generate("dare")}>
            🔥 Действие
          </button>
        </div>

        <p className="footer">Играйте ответственно и весело 🎉</p>
      </div>
    </div>
  );
}
