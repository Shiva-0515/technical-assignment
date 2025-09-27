// inputNode.js

import { useState } from "react";
import BaseNode from "./BaseNode";
import { Position } from "reactflow";

export const InputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(
    data?.inputName || id.replace("customInput-", "input_")
  );
  const [inputType, setInputType] = useState(data?.inputType || "Text");

  const handles = [{ type: "source", position: Position.Right, color: "green" }]
  return (
    <BaseNode id={id} data={data} label="Input Node" color="#d8fc9f" handles={handles}>
      
      <div className="flex flex-col gap-3">
        <div className="flex flex-col">
          <label className="text-sm font-semibold mb-1">Name</label>
          <input
            type="text"
            value={currName}
            onChange={(e) => setCurrName(e.target.value)}
            className="border border-gray-300 rounded px-2 py-1 w-full focus:outline-none focus:ring-2 focus:ring-blue-300"
          />
        </div>

        <div className="flex flex-col">
          <label className="text-sm font-medium mb-1">Type</label>
          <select
            value={inputType}
            onChange={(e) => setInputType(e.target.value)}
            className="border border-gray-300 rounded-xl px-2 py-1 w-full focus:outline-none focus:ring-2 focus:ring-blue-300"
          >
            <option value="Text">Text</option>
            <option value="File">File</option>
          </select>
        </div>
      </div>
    </BaseNode>
  );
};
