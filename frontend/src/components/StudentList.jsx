import { useEffect, useState } from "react";
import api from "../api/axios";
import { FiEdit2, FiTrash2 } from "react-icons/fi";

/* Helpers to pick pill class by marks/feedback */
const marksPill = (m) =>
  m >= 90 ? "pill green" :
  m >= 75 ? "pill blue"  :
  m >= 60 ? "pill orange":
  m >= 40 ? "pill amber" :
           "pill red";

const feedbackPill = (t) => {
  const v = (t||"").toLowerCase();
  if (v === "excellent") return "pill green";
  if (v === "good")      return "pill blue";
  if (v === "average")   return "pill orange";
  if (v === "needs improvement") return "pill amber";
  if (v === "poor")      return "pill red";
  return "pill";
};

export default function StudentList({ refresh, onEdit, onChanged }) {
  const [rows, setRows] = useState([]);

  const load = () => api.get("/students/").then(res => setRows(res.data));
  useEffect(() => { load(); }, [refresh]);

  const remove = async (id) => {
    if (!confirm("Delete this student?")) return;
    await api.delete(`/students/${id}/`);
    onChanged?.();
  };

  return (
   <div style={{
  background:"linear-gradient(135deg,#dce6ff 0%, #eaf1ff 100%)",
  padding:"32px",
  borderRadius:"18px",
  border:"1.8px solid #b9cafe",
  boxShadow:"0 12px 34px rgba(0,0,0,0.14)",
  width:"100%",
  margin:"20px auto",
  marginTop:"10px"
}}>

      <h2 style={{marginBottom:"16px", fontSize:"22px"}}>Students List</h2>

      <table className="table" style={{
        border:"1px solid #dce3f7",
        borderRadius:"12px",
        overflow:"hidden",
        width:"100%",
        fontSize:"18px"
      }}>
        <thead>
          <tr>
            {["ID","Name","Email","Course","Marks","Feedback","Actions"].map(h => (
              <th key={h} style={{background:"#f1f5ff",fontWeight:600, fontSize:"18px"}}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr><td colSpan={7} style={{padding:16}}>No students yet.</td></tr>
          ) : rows.map((s, index) => (
            <tr key={s.id} style={{ background:"#ffffff", transition:"0.25s" }}
              onMouseEnter={e=>e.currentTarget.style.background="#ecf3ff"}
              onMouseLeave={e=>e.currentTarget.style.background="#ffffff"}>

              <td>{index + 1}</td>
              <td>{s.name}</td>
              <td>{s.email}</td>
              <td>{s.course}</td>
              <td><span className={marksPill(s.marks)}>{s.marks}</span></td>
              <td><span className={feedbackPill(s.feedback)} style={{textTransform:"capitalize"}}>{s.feedback}</span></td>

              <td style={{display:"flex", gap:"14px", alignItems:"center"}}>
                <FiEdit2 style={{color:"#1976d2",cursor:"pointer"}} size={20} onClick={() => onEdit?.(s)}/>
                <FiTrash2 style={{color:"#d32f2f",cursor:"pointer"}} size={20} onClick={() => remove(s.id)}/>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
