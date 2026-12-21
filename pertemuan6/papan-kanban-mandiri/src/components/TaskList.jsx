import { useState } from "react";

function TaskList({ tasks, onToggleTask, onDeleteTask }) {
  const [filter, setFilter] = useState("Semua");
  const [cari, setCari] = useState("");

  const filteredTasks = tasks.filter((task) => {
    const cocok = task.title.toLowerCase().includes(cari.trim().toLowerCase());
    if (filter === "Aktif") return cocok && !task.completed;
    if (filter === "Selesai") return cocok && task.completed;
    return cocok;
  });

  const completedCount = tasks.filter((t) => t.completed).length;

  return (
    <div>
      <div className="baris">
        <input
          className="input"
          type="search"
          placeholder="Cari tugas..."
          value={cari}
          onChange={(e) => setCari(e.target.value)}
        />
      </div>

      <div
        className="baris"
        style={{
          justifyContent: "space-between",
          alignItems: "center",
          marginTop: "10px",
        }}
      >
        <div className="baris">
          {["Semua", "Aktif", "Selesai"].map((status) => (
            <button
              key={status}
              type="button"
              className={`tombol tombol-filter ${filter === status ? "aktif" : ""}`}
              onClick={() => setFilter(status)}
            >
              {status}
            </button>
          ))}
        </div>
        <span style={{ fontSize: "13px" }}>
          {completedCount} dari {tasks.length} selesai
        </span>
      </div>

      {filteredTasks.length === 0 ? (
        <p className="kosong">Tidak ada tugas yang cocok.</p>
      ) : (
        <ul className="daftar-tugas">
          {filteredTasks.map((task) => (
            <li key={task.id} className="item-tugas">
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => onToggleTask(task.id)}
              />
              <span
                className={`judul-tugas ${task.completed ? "selesai" : ""}`}
              >
                {task.title}
              </span>
              <span className={`badge badge-${task.priority}`}>
                {task.priority}
              </span>
              <button
                type="button"
                className="tombol tombol-hapus"
                onClick={() => onDeleteTask(task.id)}
              >
                Hapus
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default TaskList;
