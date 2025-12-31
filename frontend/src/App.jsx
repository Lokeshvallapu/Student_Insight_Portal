import { useState } from "react";
import StatsBar from "./components/StatsBar";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";

export default function App() {
  const [editing, setEditing] = useState(null);
  const [version, setVersion] = useState(0);
  const bump = () => setVersion(v => v + 1);

  return (
    <div className="container">
      <h1>Student Insight Portal</h1>

      {/* Stats at top */}
      <div className="center">
        <StatsBar refresh={version} />
      </div>

      {/* Form */}
      <div className="center">
        <div style={{ width: 420 }}>
          <StudentForm
            editing={editing}
            onSaved={() => { setEditing(null); bump(); }}
            onCancel={() => setEditing(null)}
          />
        </div>
      </div>

      {/* Table */}
      <StudentList
        refresh={version}
        onEdit={setEditing}
        onChanged={bump}
      />
    </div>
  );
}
