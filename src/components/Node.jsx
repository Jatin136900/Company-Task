import { useState } from "react";

export default function Node({
  node,
  parentId,
  onAdd,
  onDelete,
  onEdit,
  children
}) {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(node.label);

  return (
    <div className="node-wrapper">
      <div className={`node ${node.type}`}>
        {editing ? (
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onBlur={() => {
              onEdit(node.id, value);
              setEditing(false);
            }}
            autoFocus
          />
        ) : (
          <p onClick={() => setEditing(true)}>{node.label}</p>
        )}

        {/* BUTTONS */}
        {node.type === "branch" ? (
          <div className="btns">
            <button onClick={() => onAdd("action", node.id, "true")}>
              + True
            </button>
            <button onClick={() => onAdd("action", node.id, "false")}>
              + False
            </button>
          </div>
        ) : node.type !== "end" ? (
          <div className="btns">
            <button onClick={() => onAdd("action", node.id)}>Action</button>
            <button onClick={() => onAdd("branch", node.id)}>Branch</button>
            <button onClick={() => onAdd("end", node.id)}>End</button>
          </div>
        ) : null}

        {parentId && (
          <button
            className="del"
            onClick={() => onDelete(node.id, parentId)}
          >
            ✖
          </button>
        )}
      </div>

      <div className="children">{children}</div>
    </div>
  );
}
