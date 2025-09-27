// submit.js

// export const SubmitButton = () => {

//     const handeSubmit = () => {
//         alert('Form submitted!');
//     };
//     return (
//         <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
//             <button type="submit" onClick={handeSubmit}>Submit</button>
//         </div>
//     );
// }


// submit.js
import { useStore } from './store';
import { shallow } from 'zustand/shallow';
import {toast , Toaster} from 'react-hot-toast';
export const SubmitButton = () => {
  // Get nodes and edges from zustand store
  const { nodes, edges } = useStore(
    (state) => ({
      nodes: state.nodes,
      edges: state.edges,
    }),
    shallow
  );

  const handleSubmit = async () => {
    toast.dismiss();
    try {
      const response = await fetch("http://127.0.0.1:8000/pipelines/parse", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ nodes, edges }),
      });

      if (!response.ok) {
        throw new Error("Failed to submit pipeline");
      }

      const data = await response.json();

      // Show results in a user-friendly alert
                toast.success(
                `Pipeline Info:\nNodes: ${data.num_nodes}\nEdges: ${data.num_edges}\nIs DAG: ${data.is_dag ? "Yes" : "No"}`,
                {
                    style: {
                    borderRadius: '10px',
                    background: '#D2EAF0',
                    color: '#000',
                    },
                    duration: 1500 // 1.5 seconds
                }
                );

    } catch (err) {
      console.error(err);
      toast.error("Error submitting pipeline");
    }
  };

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: "1rem" }}>
      <button
        type="button"
        onClick={handleSubmit}
        
        style={{
          padding: "10px 20px ",
          backgroundColor: "#305081",
          color: "white",
          fontWeight: "bold",
          border: "none",
          cursor: "pointer",
          width: "100px"
        }}
      className={`rounded-3xl drop-shadow-lg border w-52 hover:shadow-xl transition-shadow duration-300 `}
      >
        Submit
      </button>
      <Toaster position="top-center"  />
    </div>
  );
};
