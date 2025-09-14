import React from "react";
import { useNavigate, useParams } from "react-router-dom";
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
export default function TaskDetail() {
  const { id } = useParams<{ id: string }>();
  const task = tasks.find((t) => t.id === Number(id));

  if (!task) {
    return <p>Công việc không tồn tại.</p>;
  }
  const navigate = useNavigate();
  const handleClick = () => {
    navigate("/task");
  }
  return (
    <div>
      <div style={{ padding: "20px" }}>
        <h2>{task.title}</h2>
        <p>{task.description}</p>
        <button onClick={handleClick} style={{backgroundColor: "blue", borderRadius: "6px", color: "white", width: "80px", height: "30px", border: "1px solid white"}}>Quay lai</button>
      </div>
    </div>
  );
}
