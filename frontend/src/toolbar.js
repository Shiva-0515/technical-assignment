// toolbar.js

import { DraggableNode } from './draggableNode';

export const PipelineToolbar = () => {

    return (
            <div style={{ padding: '10px'}}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px'}}>
                <DraggableNode type='customInput' label='Input'/>
                <DraggableNode type='llm' label='LLM' color = '#048778' />
                <DraggableNode type='customOutput' label='Output' />
                <DraggableNode type='text' label='Text' color = '#94AC9E'/>
            </div>
        </div>
    );
};
