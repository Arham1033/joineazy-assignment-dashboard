import { useMemo, useState } from "react";

export default function StudentDashboard({ user, assignments, setAssignments }) {
  const [confirmId, setConfirmId] = useState(null);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const mine = useMemo(
    () => assignments.filter((a) => a.assignedTo.includes(user.id)),
    [assignments, user.id]
  );
  const submittedCount = mine.filter((a) => a.submissions[user.id]).length;

  const visible = mine.filter((a) => {
    const matchesSearch = a.title.toLowerCase().includes(search.toLowerCase());
    const done = a.submissions[user.id];
    const matchesFilter = filter === "all" || (filter === "submitted" ? done : !done);
    return matchesSearch && matchesFilter;
  });

  function confirmSubmit(id) {
    setAssignments((prev) =>
      prev.map((a) =>
        a.id === id
          ? { ...a, submissions: { ...a.submissions, [user.id]: true } }
          : a
      )
    );
    setConfirmId(null);
  }

  return (
    <div>
      <div className="bg-white rounded-2xl shadow-sm p-5 mb-5">
        <h2 className="text-xl font-bold">My Assignments</h2>
        <p className="text-slate-500 mt-1">{submittedCount} of {mine.length} submitted</p>
        <div className="h-3 bg-slate-200 rounded-full mt-3 overflow-hidden">
          <div className="h-full bg-emerald-500 transition-all"
            style={{ width: mine.length ? `${(submittedCount / mine.length) * 100}%` : "0%" }} />
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        <input value={search} onChange={(e) => setSearch(e.target.value)}
          placeholder="Search assignments..."
          className="flex-1 border rounded-xl px-4 py-2.5 bg-white" />
        <select value={filter} onChange={(e) => setFilter(e.target.value)}
          className="border rounded-xl px-4 py-2.5 bg-white">
          <option value="all">All</option>
          <option value="submitted">Submitted</option>
          <option value="pending">Pending</option>
        </select>
      </div>

      {visible.length === 0 ? (
        <div className="bg-white rounded-2xl p-10 text-center text-slate-500">
          No assignments found.
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {visible.map((a) => {
            const done = a.submissions[user.id];
            const overdue = !done && new Date(a.dueDate) < new Date();
            return (
              <article key={a.id} className="bg-white rounded-2xl shadow-sm p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-bold">{a.title}</h3>
                  <span className={`text-xs px-2 py-1 rounded-full ${done ? "bg-emerald-100 text-emerald-700" : overdue ? "bg-red-100 text-red-700" : "bg-amber-100 text-amber-700"}`}>
                    {done ? "Submitted" : overdue ? "Overdue" : "Pending"}
                  </span>
                </div>
                <p className="text-slate-600 mt-2">{a.description}</p>
                <p className="text-sm text-slate-500 mt-3">Due: {a.dueDate}</p>
                <a href={a.driveLink} target="_blank" rel="noreferrer"
                  className="inline-block mt-3 text-indigo-600 font-medium underline">
                  Open Drive submission link
                </a>
                {!done && (
                  <button onClick={() => setConfirmId(a.id)}
                    className="block mt-4 w-full bg-indigo-600 text-white py-2.5 rounded-xl font-medium">
                    Yes, I have submitted
                  </button>
                )}
              </article>
            );
          })}
        </div>
      )}

      {confirmId && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl p-6 w-full max-w-sm">
            <h3 className="font-bold text-lg">Confirm submission</h3>
            <p className="text-slate-600 mt-2">Are you sure you submitted this assignment on Drive?</p>
            <div className="flex gap-3 mt-5">
              <button onClick={() => setConfirmId(null)}
                className="flex-1 border rounded-xl py-2.5">Cancel</button>
              <button onClick={() => confirmSubmit(confirmId)}
                className="flex-1 bg-emerald-600 text-white rounded-xl py-2.5 font-medium">
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}