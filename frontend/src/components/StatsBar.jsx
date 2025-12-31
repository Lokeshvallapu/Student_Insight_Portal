import { useEffect, useState } from "react";
import api from "../api/axios";

export default function StatsBar({ refresh }) {
  const [stats, setStats] = useState({ average_marks: 0, total_students: 0 });

  useEffect(() => {
    api.get("/students/stats/").then(res => setStats(res.data));
  }, [refresh]);

  return (
    <div className="stat">
      <strong>Average Marks:</strong> {stats.average_marks}
      <span style={{color:"#d1d5db"}}>|</span>
      <strong>Total Students:</strong> {stats.total_students}
    </div>
  );
}
