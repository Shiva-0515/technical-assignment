// // llmNode.js

// import { Handle, Position } from 'reactflow';

// export const LLMNode = ({ id, data }) => {

//   return (
//     <div style={{width: 200, height: 80, border: '1px solid black'}}>
//       <Handle
//         type="target"
//         position={Position.Left}
//         id={`${id}-system`}
//         style={{top: `${100/3}%`}}
//       />
//       <Handle
//         type="target"
//         position={Position.Left}
//         id={`${id}-prompt`}
//         style={{top: `${200/3}%`}}
//       />
//       <div>
//         <span>LLM</span>
//       </div>
//       <div>
//         <span>This is a LLM.</span>
//       </div>
//       <Handle
//         type="source"
//         position={Position.Right}
//         id={`${id}-response`}
//       />
//     </div>
//   );
// }

// frontend/src/nodes/LLMNode.js
import BaseNode from "./BaseNode";
import { Position } from "reactflow";

export const LLMNode = ({ id, data }) => {
  const handles = [{ id: "left-1",type: "target", position: Position.Left , style:{top:"33%"} },
                  { id: "left-2",type: "target", position: Position.Left , style :{top : "66%"}},
                { id: "right-1",type: "source", position: Position.Right }]
  return (
    <BaseNode id={id} data={data} label="LLM Node" color="#6E6F72" handles={handles}>
      <div className="flex flex-col gap-2 text-sm">
        <p className="font-normal px-3">This node represents a Language Model.</p>
      </div>

      {/* Multiple input handles on the left */}
      {/* <Handle
        type="target"
        position={Position.Left}
        id={`${id}-system`}
        style={{ top: "33%" }}
      />
      <Handle
        type="target"
        position={Position.Left}
        id={`${id}-prompt`}
        style={{ top: "66%" }}
      />

      {/* Output handle on the right */}
      {/*<Handle
        type="source"
        position={Position.Right}
        id={`${id}-response`}
      /> */}
    </BaseNode>
  );
};
