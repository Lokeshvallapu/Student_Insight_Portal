import { useEffect, useState } from "react";
import api from "../api/axios";

const empty = { name:"", email:"", marks:"", course:"" };

export default function StudentForm({ editing, onSaved, onCancel }) {
  const [form, setForm] = useState(empty);
  const isEdit = Boolean(editing?.id);

  useEffect(() => {
    setForm(isEdit ? { name:editing.name, email:editing.email, marks:editing.marks, course:editing.course } : empty);
  }, [isEdit, editing]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const save = async () => {
    const payload = { ...form, marks: Number(form.marks) || 0 };
    if (isEdit) await api.put(`/students/${editing.id}/`, payload);
    else await api.post("/students/", payload);
    setForm(empty);
    onSaved?.();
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
  marginTop:"20px"
}}>


      <h2 style={{marginBottom:18,fontSize:22,fontWeight:"700"}}>Student</h2>

      <div style={{display:"grid", gap:14}}>
        <input name="name" placeholder="Name" value={form.name} onChange={handleChange}
          style={{padding:"14px",borderRadius:"10px",border:"1.6px solid #c2cdeb",fontSize:"20px"}} />

        <input name="email" placeholder="Email" value={form.email} onChange={handleChange}
          style={{padding:"14px",borderRadius:"10px",border:"1.6px solid #c2cdeb",fontSize:"20px"}} />

        <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:14}}>
          <input name="course" placeholder="Course" value={form.course} onChange={handleChange}
            style={{padding:"14px",borderRadius:"10px",border:"1.6px solid #c2cdeb",fontSize:"20px"}} />

          <input name="marks" placeholder="Marks" value={form.marks} onChange={handleChange}
            style={{padding:"14px",borderRadius:"10px",border:"1.6px solid #c2cdeb",fontSize:"20px"}} />
        </div>
      </div>

      <button onClick={save} style={{
        width:"100%", marginTop:"22px", padding:"14px",
        background:"#2a7ff5", color:"white", fontWeight:"700",
        borderRadius:"12px", border:"none", fontSize:"18px", cursor:"pointer"
      }}>
        {isEdit ? "Update" : "Add"}
      </button>

      {isEdit && (
        <button onClick={onCancel} style={{
          width:"100%", marginTop:"10px", padding:"12px",
          background:"#f1f1f1", color:"#333", fontWeight:"600",
          borderRadius:"12px", border:"none", cursor:"pointer"
        }}>
          Cancel
        </button>
      )}
    </div>
  );
}
