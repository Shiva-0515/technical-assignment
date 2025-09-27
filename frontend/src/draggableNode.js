// draggableNode.js

export const DraggableNode = ({ type, label , color }) => {
    const onDragStart = (event, nodeType) => {
      const appData = { nodeType }
      event.target.style.cursor = 'grabbing';
      event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
      event.dataTransfer.effectAllowed = 'move';
    };
  
    return (
      <div
        className={`${type} hover:shadow-xl transition-shadow duration-300 `}
        onDragStart={(event) => onDragStart(event, type)}
        onDragEnd={(event) => (event.target.style.cursor = 'grab')}
        style={{ 
          cursor: 'grab', 
          minWidth: '80px', 
          height: '40px',
          display: 'flex', 
          alignItems: 'center', 
          borderRadius: '3px',
          backgroundColor: color ? color : '#A4A7B0',
          justifyContent: 'center', 
          flexDirection: 'column'
        }}
        draggable
      >
          <span style={{ color: '#fff' }}>{label}</span>
      </div>
    );
  };
  