export default function Login({ users, onLogin }) {
  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow p-6 w-full max-w-md">
        <h1 className="text-2xl font-bold mb-1">Assignment Dashboard</h1>
        <p className="text-slate-500 mb-5">Select a user to continue (mock login)</p>
        <div className="space-y-2">
          {users.map((u) => (
            <button key={u.id} onClick={() => onLogin(u)}
              className="w-full flex justify-between items-center border rounded-xl px-4 py-3 hover:border-indigo-500 hover:bg-indigo-50 text-left">
              <span className="font-medium">{u.name}</span>
              <span className={`text-xs px-2 py-1 rounded-full ${u.role === "admin" ? "bg-indigo-100 text-indigo-700" : "bg-emerald-100 text-emerald-700"}`}>
                {u.role === "admin" ? "Professor" : "Student"}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}