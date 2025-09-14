import React from "react";
import { Link } from "react-router-dom";
import TaskCard from "../../components/TaskCard";
const tasks = [
  {
    id: 1,
    title: "Học React Router",
    description: "Làm quen với Dynamic Routes và useNavigate",
  },
  {
    id: 2,
    title: "Ôn lại TailWind",
    description: "Thực hành tạo UI cơ bản bằng Tailwind CSS",
  },
  {
    id: 3,
    title: "Hoàn thành BTVN",
    description: "Đẩy code lên Github và nộp link",
  },
];
export default function TaskList() {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Danh sách công việc</h2>
      {tasks.map((t) => (
        <TaskCard key={t.id} task={t} />
      ))}
    </div>
  );
}
