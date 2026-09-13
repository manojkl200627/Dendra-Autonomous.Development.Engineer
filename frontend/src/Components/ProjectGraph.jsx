import React, { useMemo, useCallback } from 'react';
import ReactFlow, {
  ReactFlowProvider,
  Panel,
  useNodesState,
  useEdgesState,
  Controls,
  Background,
  MarkerType,
} from 'reactflow';
import dagre from 'dagre';
import 'reactflow/dist/style.css';

// --- 1. Your JSON Data ---
const treeData = {
  "tree": {
    "name": "1db60872-54f4-4246-bb83-d53450b5def6",
    "path": "/",
    "type": "folder",
    "children": [
      {
        "name": "analysis",
        "path": "analysis",
        "type": "folder",
        "children": [
          { "name": "analysis.json", "path": "analysis\\analysis.json", "type": "file", "extension": ".json" }
        ]
      },
      {
        "name": "messy-express-backend",
        "path": "messy-express-backend",
        "type": "folder",
        "children": [
          { "name": ".env.example", "path": "messy-express-backend\\.env.example", "type": "file", "extension": ".example" },
          { "name": "README.md", "path": "messy-express-backend\\README.md", "type": "file", "extension": ".md" },
          {
            "name": "config",
            "path": "messy-express-backend\\config",
            "type": "folder",
            "children": [{ "name": "db.js", "path": "messy-express-backend\\config\\db.js", "type": "file", "extension": ".js" }]
          },
          {
            "name": "controllers",
            "path": "messy-express-backend\\controllers",
            "type": "folder",
            "children": [
              { "name": "orderController.js", "path": "messy-express-backend\\controllers\\orderController.js", "type": "file", "extension": ".js" },
              { "name": "productController.js", "path": "messy-express-backend\\controllers\\productController.js", "type": "file", "extension": ".js" },
              { "name": "userController.js", "path": "messy-express-backend\\controllers\\userController.js", "type": "file", "extension": ".js" }
            ]
          },
          {
            "name": "middleware",
            "path": "messy-express-backend\\middleware",
            "type": "folder",
            "children": [{ "name": "auth.js", "path": "messy-express-backend\\middleware\\auth.js", "type": "file", "extension": ".js" }]
          },
          {
            "name": "models",
            "path": "messy-express-backend\\models",
            "type": "folder",
            "children": [
              { "name": "Order.js", "path": "messy-express-backend\\models\\Order.js", "type": "file", "extension": ".js" },
              { "name": "Product.js", "path": "messy-express-backend\\models\\Product.js", "type": "file", "extension": ".js" },
              { "name": "User.js", "path": "messy-express-backend\\models\\User.js", "type": "file", "extension": ".js" }
            ]
          },
          { "name": "package.json", "path": "messy-express-backend\\package.json", "type": "file", "extension": ".json" },
          { "name": "routes", "path": "messy-express-backend\\routes", "type": "folder", "children": [] },
          { "name": "server.js", "path": "messy-express-backend\\server.js", "type": "file", "extension": ".js" },
          {
            "name": "utils",
            "path": "messy-express-backend\\utils",
            "type": "folder",
            "children": [{ "name": "helpers.js", "path": "messy-express-backend\\utils\\helpers.js", "type": "file", "extension": ".js" }]
          }
        ]
      }
    ]
  }
};

// --- 2. Custom Colorful Circular Node ---
const CustomNode = ({ data }) => {
  let bgColor = '#f3f4f6';
  let borderColor = '#9ca3af';

  if (data.type === 'folder') {
    bgColor = '#ffffff';
    borderColor = '#6b7280';
  } else {
    switch (data.extension) {
      case '.js': bgColor = '#fbbf24'; borderColor = '#d97706'; break;
      case '.json': bgColor = '#2dd4bf'; borderColor = '#0f766e'; break;
      case '.md': bgColor = '#60a5fa'; borderColor = '#1d4ed8'; break;
      case '.example': bgColor = '#f87171'; borderColor = '#b91c1c'; break;
      default: bgColor = '#e5e7eb'; borderColor = '#4b5563';
    }
  }

  // Determine size based on text length to keep it circular
  const size = data.label.length > 15 ? 130 : 100;

  return (
    <div
      style={{
        background: bgColor,
        border: `3px solid ${borderColor}`,
        borderRadius: '50%',
        width: size,
        height: size,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
        padding: '8px',
        textAlign: 'center',
        fontSize: '10px',
        fontWeight: 'bold',
        color: '#1f2937',
        wordBreak: 'break-word',
        overflow: 'hidden',
        lineHeight: '1.1',
      }}
    >
      {data.label}
    </div>
  );
};

const nodeTypes = { custom: CustomNode };

// --- 3. Corrected Layout Algorithm ---
const getLayoutedElements = (tree) => {
  const g = new dagre.graphlib.Graph();
  g.setDefaultEdgeLabel(() => ({}));
  // Increased nodesep and ranksep to give lines room to breathe
  g.setGraph({ rankdir: 'LR', nodesep: 100, ranksep: 150 });

  const nodes = [];
  const edges = [];

  const traverse = (node, parentId = null) => {
    // Ensure ID is a string and matches perfectly
    const id = node.path === "/" ? "root" : String(node.path);
    
    // Add to Dagre
    g.setNode(id, { width: 130, height: 130 });

    // Add to React Flow Nodes
    nodes.push({
      id,
      type: 'custom',
      data: { 
        label: node.name, 
        type: node.type, 
        extension: node.extension,
      },
      position: { x: 0, y: 0 }, // Dagre will overwrite this
    });

    // Add Edge
    if (parentId) {
      g.setEdge(parentId, id);
      edges.push({
        id: `e-${parentId}-${id}`,
        source: parentId, // Must match node ID exactly
        target: id,       // Must match node ID exactly
        type: 'default',  // Changed from bezier to default to ensure SVG renders
        animated: true,
        style: { stroke: '#94a3b8', strokeWidth: 2 },
        markerEnd: { type: MarkerType.ArrowClosed, color: '#94a3b8' },
      });
    }

    if (node.children) {
      node.children.forEach(child => traverse(child, id));
    }
  };

  traverse(tree);
  dagre.layout(g);

  // Apply Dagre positions back to React Flow nodes
  const layoutedNodes = nodes.map((node) => {
    const nodeWithPosition = g.node(node.id);
    return {
      ...node,
      position: {
        x: nodeWithPosition.x - 65, // half of width (130/2)
        y: nodeWithPosition.y - 65, // half of height (130/2)
      },
    };
  });

  console.log(`Generated ${layoutedNodes.length} nodes and ${edges.length} edges.`);
  return { nodes: layoutedNodes, edges };
};

// --- 4. Main App Component ---
function FlowApp() {
  const { nodes: initialNodes, edges: initialEdges } = useMemo(
    () => getLayoutedElements(treeData.tree),
    []
  );

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const onReset = useCallback(() => {
    // Deep copy to reset positions
    const resetNodes = initialNodes.map(n => ({ ...n, position: { ...n.position } }));
    const resetEdges = initialEdges.map(e => ({ ...e }));
    setNodes(resetNodes);
    setEdges(resetEdges);
  }, [initialNodes, initialEdges, setNodes, setEdges]);

  return (
    // CRITICAL FIX: Ensure the wrapper has explicit height and width
    <div style={{ width: '100vw', height: '100vh', position: 'relative', background: '#f8fafc' }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{ padding: 0.2 }}
        minZoom={0.1}
        maxZoom={1.5}
        defaultEdgeOptions={{
          type: 'default',
          style: { strokeWidth: 2, stroke: '#64748b' },
        }}
      >
        <Controls />
        <Background color="#cbd5e1" gap={20} size={1} />
        
        {/* Reset Button */}
        <Panel position="top-left" style={{ margin: '10px' }}>
          <button
            onClick={onReset}
            style={{
              padding: '10px 20px',
              fontSize: '14px',
              fontWeight: 'bold',
              color: '#ffffff',
              backgroundColor: '#3b82f6',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
            }}
          >
            Reset Layout
          </button>
        </Panel>
      </ReactFlow>
    </div>
  );
}

export default function ProjectGraph() {
  return (
    <ReactFlowProvider>
      <FlowApp />
    </ReactFlowProvider>
  );
}