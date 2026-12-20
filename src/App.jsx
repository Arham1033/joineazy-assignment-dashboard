import { useEffect, useState } from "react";
import { users, seedAssignments } from "./data/seed";
import Login from "./components/Login";
import StudentDashboard from "./pages/StudentDashboard";
import AdminDashboard from "./pages/AdminDashboard";

export default function App() {
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem("currentUser");
    return saved ? JSON.parse(saved) : null;
  });
  const [assignments, setAssignments] = useState(() => {
    const saved = localStorage.getItem("assignments");
    return saved ? JSON.parse(saved) : seedAssignments;
  });

  useEffect(() => {
    localStorage.setItem("assignments", JSON.stringify(assignments));
  }, [assignments]);

  useEffect(() => {
    if (currentUser) localStorage.setItem("currentUser", JSON.stringify(currentUser));
    else localStorage.removeItem("currentUser");
  }, [currentUser]);

  if (!currentUser) return <Login users={users} onLogin={setCurrentUser} />;

  return (
    <div className="min-h-screen bg-slate-100">
      <header className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="font-bold text-lg">Assignment & Review Dashboard</h1>
          <div className="flex items-center gap-3">
            <span className="text-sm text-slate-600">{currentUser.name} ({currentUser.role})</span>
            <button onClick={() => setCurrentUser(null)}
              className="text-sm bg-slate-900 text-white px-3 py-1.5 rounded-lg">Logout</button>
          </div>
        </div>
      </header>
      <main className="max-w-6xl mx-auto px-4 py-6">
        {currentUser.role === "student" ? (
          <StudentDashboard user={currentUser} assignments={assignments} setAssignments={setAssignments} />
        ) : (
          <AdminDashboard user={currentUser} users={users} assignments={assignments} setAssignments={setAssignments} />
        )}
      </main>
    </div>
  );
}