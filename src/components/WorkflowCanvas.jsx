import { useState } from "react";
import Node from "./Node";
import initialWorkflow from "../data/initialWorkflow";

export default function WorkflowCanvas() {
  const [workflow, setWorkflow] = useState(initialWorkflow);

  // ================= CREATE NODE =================
  const createNode = (type, parentId, branchKey = null) => {
    const id = Date.now().toString();

    setWorkflow((prev) => {
      const newNode = {
        id,
        type,
        label:
          type === "action"
            ? "New Action"
            : type === "branch"
            ? "Condition"
            : "End",
        children:
          type === "branch"
            ? { true: null, false: null }
            : []
      };

      const updated = { ...prev, [id]: newNode };

      if (branchKey) {
        updated[parentId].children[branchKey] = id;
      } else {
        updated[parentId].children = [id];
      }

      return updated;
    });
  };

  // ================= DELETE NODE =================
  const deleteNode = (nodeId, parentId) => {
    setWorkflow((prev) => {
      const updated = { ...prev };
      const parent = updated[parentId];
      const node = updated[nodeId];

      if (parent.type === "branch") {
        Object.keys(parent.children).forEach((key) => {
          if (parent.children[key] === nodeId) {
            parent.children[key] = null;
          }
        });
      } else {
        parent.children = node.children || [];
      }

      delete updated[nodeId];
      return updated;
    });
  };

  // ================= EDIT LABEL =================
  const editLabel = (id, value) => {
    setWorkflow((prev) => ({
      ...prev,
      [id]: { ...prev[id], label: value }
    }));
  };

  // ================= SAVE =================
  const saveWorkflow = () => {
    console.log("WORKFLOW DATA:", workflow);
  };

  // ================= RENDER TREE =================
  const renderNode = (id, parentId = null) => {
    const node = workflow[id];
    if (!node) return null;

    return (
      <Node
        key={id}
        node={node}
        parentId={parentId}
        onAdd={createNode}
        onDelete={deleteNode}
        onEdit={editLabel}
      >
        {node.type === "branch" ? (
          <div className="branch">
            <div className="branch-col">
              <p>True</p>
              {node.children.true &&
                renderNode(node.children.true, id)}
            </div>

            <div className="branch-col">
              <p>False</p>
              {node.children.false &&
                renderNode(node.children.false, id)}
            </div>
          </div>
        ) : (
          node.children.map((childId) =>
            renderNode(childId, id)
          )
        )}
      </Node>
    );
  };

  return (
    <>
      <button className="save-btn" onClick={saveWorkflow}>
        Save Workflow
      </button>

      <div className="canvas">{renderNode("start")}</div>
    </>
  );
}