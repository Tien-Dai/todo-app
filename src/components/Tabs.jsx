function Tabs({ tab, setTab }) {
  return (
    <div className="tabs">
      <button
        className={tab === "all" ? "active" : ""}
        onClick={() => setTab("all")}
      >
        All
      </button>
      <button
        className={tab === "active" ? "active" : ""}
        onClick={() => setTab("active")}
      >
        Active
      </button>
      <button
        className={tab === "completed" ? "active" : ""}
        onClick={() => setTab("completed")}
      >
        Completed
      </button>
    </div>
  );
}

export default Tabs;
