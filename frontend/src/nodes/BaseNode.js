
import React from "react";
import { Handle, Position } from "reactflow";
const BaseNode = ({ data,children, label, color , handles = []}) => {
  return (
    <div
      className={`rounded-2xl drop-shadow-lg border w-52 hover:shadow-xl transition-shadow duration-300 relative`}
      style={{ border:`4px solid ${color}`,backgroundColor: "#fff" }}
    >
      {/* Header */}
      <div
        className={`rounded-t-xl px-3 py-2 text-dark font-semibold text-sm`}
        style={{ backgroundColor: color || "#3B82F6" }}
      >
        {label}
      </div>
      
      <div>{children}</div>
      
      {/* Dynamic Handles */}
      {handles.length > 0 && handles.map((h, index) => (
        <Handle
          key={h.id || `${label}-handle-${index}`}
          id={h.id || `${label}-handle-${index}`}
          type={h.type || "source"}
          position={h.position || Position.Right}
          style={{
            position: "absolute",
            width: h.size || 10,
            height: h.size || 10,
            borderRadius: "50%",
            background: "#fff" || h.color,
            border: "2px solid #555",
            top: h.top,
            zIndex: 100, // Important
            transform: h.position === Position.Left || h.position === Position.Right
              ? "translateY(-50%)"
              : undefined,
            left: h.position === Position.Left ? (h.offset || -10) : undefined,
            right: h.position === Position.Right ? (h.offset || -10) : undefined,
            ...h.style,
          }}
        />
      ))}
    </div>
  );
};

export default BaseNode;
