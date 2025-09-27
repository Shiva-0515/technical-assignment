// frontend/src/nodes/OutputNode.js
import { useState } from "react";
import BaseNode from "./BaseNode";
import { Position } from "reactflow";

export const OutputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(
    data?.outputName || id.replace("customOutput-", "output_")
  );
  const [outputType, setOutputType] = useState(data?.outputType || "Text");

  const handleNameChange = (e) => setCurrName(e.target.value);
  const handleTypeChange = (e) => setOutputType(e.target.value);

  const handle = [{type:"target",position:Position.Left }]
  return (
    <BaseNode id={id} data={data} label="Output" color="#C3BFFC" handles={handle}>
      <div>
        <label className="text-sm font-semibold mb-1">
          Name:
          <input type="text" value={currName} onChange={handleNameChange}
          className="border border-gray-300 rounded px-2 py-1 w-full focus:outline-none focus:ring-2 focus:ring-blue-300"
           />
        </label>
        <label className="text-sm font-medium mb-1">Type</label>
          <select
            value={outputType}
            onChange={(e) => handleTypeChange(e.target.value)}
            className="border border-gray-300 rounded-xl px-2 py-1 w-full focus:outline-none focus:ring-2 focus:ring-blue-300"
          >
            <option value="Text">Text</option>
            <option value="File">File</option>
          </select>
      </div>
    </BaseNode>
  );
};
