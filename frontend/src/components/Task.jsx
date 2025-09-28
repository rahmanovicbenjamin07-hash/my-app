import "./Task.css";

export default function Task({ title, done, onToggle, onDelete }) {
  return (
    <div
      style={{
        display: "flex",
        minWidth: "450px",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "24px",
        margin: "5px 0",
        borderRadius: "20px",
        backgroundColor: "#ffffffff",
        boxShadow: "2px 2px 8px 2px rgba(0, 0, 0, 0.4)",
      }}
    >
      <span
        style={{
          textDecoration: done ? "line-through" : "none",
          color: done ? "#aaa" : "#000",
          fontFamily: "Verdana",
          textTransform: "uppercase",
        }}
      >
        {title}
      </span>

      <div>
        <button
          onClick={onToggle}
          style={{
            marginRight: "5px",
            padding: "5px 10px",
            cursor: "pointer",
            borderRadius: "3px",
            backgroundColor: done ? "#4caf50" : "#7b51faff",
            color: "#ffffffff",
            border: "none",
            minWidth: "60px",
            whiteSpace: "nowrap",
            boxShadow: "2px 2px 8px 2px rgba(0, 0, 0, 0.4)",
            fontWeight: "bold",
          }}
        >
          {done ? "Undone" : "Done"}
        </button>

        <button
          onClick={onDelete}
          style={{
            padding: "5px 10px",
            cursor: "pointer",
            borderRadius: "3px",
            backgroundColor: "#f31000ff",
            color: "#fff",
            border: "none",
            boxShadow: "2px 2px 8px 2px rgba(0, 0, 0, 0.4)",
            fontWeight: "bold",
          }}
        >
          Delete
        </button>
      </div>
    </div>
  );
}
