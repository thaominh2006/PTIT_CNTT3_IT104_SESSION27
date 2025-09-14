import React from "react";
import { Link } from "react-router-dom";
interface IDataTask {
  id: number;
  title: string;
  description: string;
}
export default function TaskCard({ task }: { task: IDataTask }) {
  return (
    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: "8px",
        padding: "15px",
        marginBottom: "15px",
        maxWidth: "500px",
      }}
    >
      <h3>{task.title}</h3>
      <p>{task.description}</p>
      <Link to={`/tasks/${task.id}`} style={{ color: "blue" }}>
        Xem chi tiết
      </Link>
    </div>
  );
}
