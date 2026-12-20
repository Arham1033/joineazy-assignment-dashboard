import { useMemo, useState } from "react";

const emptyForm = { title: "", description: "", dueDate: "", driveLink: "", assignedTo: [] };

export default function AdminDashboard({ user, users, assignments, setAssignments }) {
  const students = users.filter((u) => u.role === "student");
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");

  const mine = useMemo(
    () => assignments.filter((a) => a.createdBy === user.id),
    [assignments, user.id]
  );

  function toggleStudent(id) {
    setForm((f) => ({
      ...f,
      assignedTo: f.assignedTo.includes(id)
        ? f.assignedTo.filter((s) => s !== id)
        : [...f.assignedTo, id],
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.title.trim() || !form.dueDate || !form.driveLink.trim()) {
      setError("Title, due date and Drive link are required.");
      return;
    }
    if (form.assignedTo.length === 0) {
      setError("Select at least one student, or assign to all.");
      return;
    }
    setError("");

    if (editingId) {
      setAssignments((prev) =>
        prev.map((a) => {
          if (a.id !== editingId) return a;
          const submissions = {};
          form.assignedTo.forEach((sid) => { submissions[sid] = a.submissions[sid] || false; });
          return { ...a, ...form, submissions };
        })
      );
      setEditingId(null);
    } else {
      const submissions = {};
      form.assignedTo.forEach((sid) => { submissions[sid] = false; });
      setAssignments((prev) => [
        { id: crypto.randomUUID(), ...form, createdBy: user.id, submissions },
        ...prev,
      ]);
    }
    setForm(emptyForm);
  }

  function startEdit(a) {
    setEditingId(a.id);
    setForm({ title: a.title, description: a.description, dueDate: a.dueDate, driveLink: a.driveLink, assignedTo: a.assignedTo });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function remove(id) {
    if (window.confirm("Delete this assignment?")) {
      setAssignments((prev) => prev.filter((a) => a.id !== id));
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[380px_1fr] items-start">
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm p-5 space-y-3">
        <h2 className="text-xl font-bold">{editingId ? "Edit Assignment" : "Create Assignment"}</h2>
        {error && <p className="bg-red-50 text-red-700 text-sm rounded-xl px-3 py-2">{error}</p>}
        <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })}
          placeholder="Title" className="w-full border rounded-xl px-4 py-2.5" />
        <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
          placeholder="Description" rows={3} className="w-full border rounded-xl px-4 py-2.5" />
        <input type="date" value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
          className="w-full border rounded-xl px-4 py-2.5" />
        <input value={form.driveLink} onChange={(e) => setForm({ ...form, driveLink: e.target.value })}
          placeholder="Drive link" className="w-full border rounded-xl px-4 py-2.5" />

        <div>
          <div className="flex justify-between items-center mb-2">
            <span className="font-medium text-sm">Assign to</span>
            <button type="button"
              onClick={() => setForm({ ...form, assignedTo: students.map((s) => s.id) })}
              className="text-sm text-indigo-600 font-medium">Select all</button>
          </div>
          <div className="space-y-1.5">
            {students.map((s) => (
              <label key={s.id} className="flex items-center gap-2 text-sm">
                <input type="checkbox" checked={form.assignedTo.includes(s.id)}
                  onChange={() => toggleStudent(s.id)} />
                {s.name}
              </label>
            ))}
          </div>
        </div>

        <button className="w-full bg-indigo-600 text-white py-2.5 rounded-xl font-medium">
          {editingId ? "Save changes" : "Create assignment"}
        </button>
        {editingId && (
          <button type="button" onClick={() => { setEditingId(null); setForm(emptyForm); }}
            className="w-full border py-2.5 rounded-xl">Cancel edit</button>
        )}
      </form>

      <div>
        <h2 className="text-xl font-bold mb-4">My Assignments ({mine.length})</h2>
        {mine.length === 0 ? (
          <div className="bg-white rounded-2xl p-10 text-center text-slate-500">
            No assignments yet. Create your first one.
          </div>
        ) : (
          <div className="space-y-4">
            {mine.map((a) => {
              const done = a.assignedTo.filter((sid) => a.submissions[sid]).length;
              const pct = a.assignedTo.length ? Math.round((done / a.assignedTo.length) * 100) : 0;
              return (
                <article key={a.id} className="bg-white rounded-2xl shadow-sm p-5">
                  <div className="flex flex-wrap justify-between gap-3">
                    <div>
                      <h3 className="font-bold">{a.title}</h3>
                      <p className="text-slate-600 mt-1">{a.description}</p>
                      <p className="text-sm text-slate-500 mt-2">Due: {a.dueDate}</p>
                    </div>
                    <div className="flex gap-2 h-fit">
                      <button onClick={() => startEdit(a)} className="border px-3 py-1.5 rounded-lg text-sm">Edit</button>
                      <button onClick={() => remove(a.id)} className="bg-red-600 text-white px-3 py-1.5 rounded-lg text-sm">Delete</button>
                    </div>
                  </div>

                  <div className="mt-4">
                    <div className="flex justify-between text-sm text-slate-600">
                      <span>Class completion</span><span>{done}/{a.assignedTo.length} ({pct}%)</span>
                    </div>
                    <div className="h-3 bg-slate-200 rounded-full mt-1.5 overflow-hidden">
                      <div className="h-full bg-indigo-500 transition-all" style={{ width: `${pct}%` }} />
                    </div>
                  </div>

                  <ul className="mt-4 divide-y">
                    {a.assignedTo.map((sid) => {
                      const student = students.find((s) => s.id === sid);
                      const submitted = a.submissions[sid];
                      return (
                        <li key={sid} className="py-2 flex justify-between text-sm">
                          <span>{student?.name || sid}</span>
                          <span className={submitted ? "text-emerald-600 font-medium" : "text-amber-600 font-medium"}>
                            {submitted ? "Submitted" : "Not submitted"}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}