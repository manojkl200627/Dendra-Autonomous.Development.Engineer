// import "../css/homecss.css"
// import React, { useMemo, useCallback, useState, useEffect } from 'react';
// import { use } from "react";
// import ReactFlow, {
//   Controls,
//   Panel,
//   useNodesState,
//   useEdgesState,
//   useReactFlow,
//   ReactFlowProvider,
//   Handle,      
//   Position,    
// } from 'reactflow';
// import 'reactflow/dist/style.css';
// import axios from "axios"
// import { AppContext } from "../assets/AppContexts";
// import { useContext } from "react";







// const back_uri1 = import.meta.env.VITE_BACK_URI

// const treeDatae = {
//   "tree": {
//     "name": "1db60872-54f4-4246-bb83-d53450b5def6",
//     "path": "/",
//     "type": "folder",
//     "children": [
//       {
//         "name": "analysis",
//         "path": "analysis",
//         "type": "folder",
//         "children": [
//           {
//             "name": "analysis.json",
//             "path": "analysis\\analysis.json",
//             "type": "file",
//             "extension": ".json"
//           }
//         ]
//       },
//       {
//         "name": "messy-express-backend",
//         "path": "messy-express-backend",
//         "type": "folder",
//         "children": [
//           { "name": ".env.example", "path": "messy-express-backend\\.env.example", "type": "file", "extension": ".example" },
//           { "name": "README.md", "path": "messy-express-backend\\README.md", "type": "file", "extension": ".md" },
//           {
//             "name": "config",
//             "path": "messy-express-backend\\config",
//             "type": "folder",
//             "children": [{ "name": "db.js", "path": "messy-express-backend\\config\\db.js", "type": "file", "extension": ".js" }]
//           },
//           {
//             "name": "controllers",
//             "path": "messy-express-backend\\controllers",
//             "type": "folder",
//             "children": [
//               { "name": "orderController.js", "path": "messy-express-backend\\controllers\\orderController.js", "type": "file", "extension": ".js" },
//               { "name": "productController.js", "path": "messy-express-backend\\controllers\\productController.js", "type": "file", "extension": ".js" },
//               { "name": "userController.js", "path": "messy-express-backend\\controllers\\userController.js", "type": "file", "extension": ".js" }
//             ]
//           },
//           {
//             "name": "middleware",
//             "path": "messy-express-backend\\middleware",
//             "type": "folder",
//             "children": [{ "name": "auth.js", "path": "messy-express-backend\\middleware\\auth.js", "type": "file", "extension": ".js" }]
//           },
//           {
//             "name": "models",
//             "path": "messy-express-backend\\models",
//             "type": "folder",
//             "children": [
//               { "name": "Order.js", "path": "messy-express-backend\\models\\Order.js", "type": "file", "extension": ".js" },
//               { "name": "Product.js", "path": "messy-express-backend\\models\\Product.js", "type": "file", "extension": ".js" },
//               { "name": "User.js", "path": "messy-express-backend\\models\\User.js", "type": "file", "extension": ".js" }
//             ]
//           },
//           { "name": "package.json", "path": "messy-express-backend\\package.json", "type": "file", "extension": ".json" },
//           { "name": "routes", "path": "messy-express-backend\\routes", "type": "folder", "children": [] },
//           { "name": "server.js", "path": "messy-express-backend\\server.js", "type": "file", "extension": ".js" },
//           {
//             "name": "utils",
//             "path": "messy-express-backend\\utils",
//             "type": "folder",
//             "children": [{ "name": "helpers.js", "path": "messy-express-backend\\utils\\helpers.js", "type": "file", "extension": ".js" }]
//           }
//         ]
//       }
//     ]
//   }
// };


// const useIsMobile = () => {



  
 
//   const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

//   useEffect(() => {
//     const handleResize = () => setIsMobile(window.innerWidth <= 768);
//     window.addEventListener('resize', handleResize);
//     return () => window.removeEventListener('resize', handleResize);
//   }, []);

//   return isMobile;
// };


// const CustomNode = ({ data }) => {
//   const { label, type, isMobile } = data;
  
//   const randomDelay = useMemo(() => Math.random() * 2, []);

//   return (
//     <div
//       style={{
//         position: 'relative', 
//         margin: isMobile ? "10px" : "20px",
//         background: type === 'folder' ? '#3495d57b' : '#d5b32a74',
//         border: '3px solid #fafafe',
//         borderRadius: '20px',
//         fontSize: isMobile ? '10px' : '22px',
//         width: isMobile ? 160 : 280,
//         padding: isMobile ? 15 : 30,
//         textAlign: 'center',
//         fontWeight: type === 'folder' ? 'bold' : 'normal',
//         boxShadow: '6px 6px 5px rgba(141, 45, 45, 0.1)',
//         color: '#ffffff',
//         wordBreak: 'break-word',
//         animation: `float 3s ease-in-out infinite`,
//         animationDelay: `${randomDelay}s`,
//         display: 'flex',             
//         alignItems: 'center',        
//         justifyContent: 'center',    
//       }}
//     >
//       <Handle 
//         type="target" 
//         position={Position.Top} 
//         style={{ opacity: 0, background: 'transparent', border: 'none' }} 
//       />
      
//       {label}

//       <Handle 
//         type="source" 
//         position={Position.Bottom} 
//         style={{ opacity: 0, background: 'transparent', border: 'none' }} 
//       />
//     </div>
//   );
// };


// const getLayoutedElements = (tree, isMobile) => {
//   const initialNodes = [];
//   const initialEdges = [];
  
//   const START_X = 0; 
//   const START_Y = 100; 

//   const X_SPACING = isMobile ? 200 : 350; 
//   const Y_SPACING = isMobile ? 300 : 450; 

//   const queue = [{ node: tree, depth: 0, parentId: null }];
//   const nodesByDepth = {};

//   while (queue.length > 0) {
//     const { node, depth, parentId } = queue.shift();
//     const id = node.path === "/" ? "root" : node.path;

//     if (!nodesByDepth[depth]) nodesByDepth[depth] = [];
    
//     const newNode = {
//       id,
//       type: 'custom', 
//       data: { 
//         label: node.name, 
//         type: node.type, 
//         isMobile: isMobile 
//       },
//       position: { x: 0, y: 0 }, 
//     };

//     initialNodes.push(newNode);
//     nodesByDepth[depth].push(newNode);

//     if (parentId) {
//       initialEdges.push({
//         id: `e-${parentId}-${id}`,
//         source: parentId,
//         target: id,
//         animated: true,
//         style: { stroke: '#ffffff', strokeWidth: 2 }
//       });
//     }

//     if (node.children && node.children.length > 0) {
//       node.children.forEach(child => {
//         queue.push({ node: child, depth: depth + 1, parentId: id });
//       });
//     }
//   }

//   Object.keys(nodesByDepth).forEach(depth => {
//     const nodesInRow = nodesByDepth[depth];
//     const totalNodes = nodesInRow.length;
//     const totalRowWidth = (totalNodes - 1) * X_SPACING;
    
//     nodesInRow.forEach((node, index) => {
//       const xPos = (index * X_SPACING) - (totalRowWidth / 2);
//       const yPos = depth * Y_SPACING;
      
//       node.position = {
//         x: START_X + xPos,
//         y: START_Y + yPos
//       };
//     });
//   });

//   return { nodes: initialNodes, edges: initialEdges };
// };

// function FlowContent() {

//  const {
//     selectedId
//   } = useContext(AppContext);
// const [treeData, setTreeData] = useState({
//   tree: null
// });
//   useEffect(()=>{
//   const getTree = async()=>{
//     const res = await axios.post(`${back_uri1}/get/getTreeExt`,{projectId:selectedId})
//     console.log(res);
//     // setSetTreeData([res.data.data.tree])
//     console.log(res.data.data.tree);
//     setTreeData({
//         tree: res.data.data.tree
//       });
//   }
//   getTree()
// },[])

// // const [setTreeData,setSetTreeData]= useState([])

// // const [treeData,setTreeDataa] = useState({"tree": setTreeData[0]});


// // console.log(treeData);

//   const isMobile = useIsMobile();
//   const { fitView } = useReactFlow();
  

//   const [isResetting, setIsResetting] = useState(false);

//   const nodeTypes = useMemo(() => ({ custom: CustomNode }), []);

//   const { nodes: initialNodes, edges: initialEdges } = useMemo(
//     () => getLayoutedElements(treeData.tree, isMobile),
//     [isMobile]
//   );

//   const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
//   const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

//   useEffect(() => {
//     setNodes(initialNodes);
//     setEdges(initialEdges);
//     setTimeout(() => fitView({ padding: 0.2 }), 50);
//   }, [initialNodes, initialEdges, setNodes, setEdges, fitView]);

//   const onReset = useCallback(() => {
    
//     setIsResetting(true);

    
//     const resetNodes = initialNodes.map(n => ({ ...n, position: { ...n.position } }));
//     const resetEdges = initialEdges.map(e => ({ ...e }));
//     setNodes(resetNodes);
//     setEdges(resetEdges);

    
//     setTimeout(() => fitView({ padding: 0.2, duration: 600 }), 50);

    
//     setTimeout(() => {
//       setIsResetting(false);
//     }, 650);
//   }, [initialNodes, initialEdges, setNodes, setEdges, fitView]);

//   return (
    
//     <div className={`lksdjfghksjhbdcvjkhsdgfvjhss ${isResetting ? 'smooth-transition' : ''}`}>
//       <ReactFlow
//         nodes={nodes}
//         edges={edges}
//         nodeTypes={nodeTypes} 
//         onNodesChange={onNodesChange}
//         onEdgesChange={onEdgesChange}
//         fitView
//         fitViewOptions={{ padding: 0.2 }}
//         minZoom={0.1}
//         maxZoom={1.5}
//         panOnScroll={true}
//         selectionOnDrag={true}
//         preventScrolling={true} 
//       >
//         <Controls showInteractive={false} />
        
//         <Panel position="top-left" style={{ margin: isMobile ? '10px' : '20px' }}>
//           <button
//             onClick={onReset}
//             style={{
//               padding: isMobile ? '10px 16px' : '12px 24px',
//               fontSize: isMobile ? '12px' : '14px',
//               fontWeight: 'bold',
//               color: '#ffffff',
//               backgroundColor: '#3495d5',
//               border: '2px solid #fafafe',
//               borderRadius: '30px',
//               cursor: 'pointer',
//               boxShadow: '0 4px 6px rgba(0,0,0,0.3)',
//               transition: 'transform 0.1s, background-color 0.2s',
//               WebkitTapHighlightColor: 'transparent',
//             }}
//             onMouseOver={(e) => e.target.style.backgroundColor = '#277ab3'}
//             onMouseOut={(e) => e.target.style.backgroundColor = '#3495d5'}
//             onMouseDown={(e) => e.target.style.transform = 'scale(0.95)'}
//             onMouseUp={(e) => e.target.style.transform = 'scale(1)'}
//           >
//             Reset Layout
//           </button>
//         </Panel>
//       </ReactFlow>
//     </div>
//   );
// }

// export default function ProjectApp() {



//   return (
//     <ReactFlowProvider>
//       <FlowContent />
//     </ReactFlowProvider>
//   );
// }

















import "../css/homecss.css";

import React, {
  useMemo,
  useCallback,
  useState,
  useEffect,
  useContext
} from "react";

import ReactFlow, {
  Controls,
  Panel,
  useNodesState,
  useEdgesState,
  useReactFlow,
  ReactFlowProvider,
  Handle,
  Position
} from "reactflow";

import "reactflow/dist/style.css";

import axios from "axios";

import { AppContext } from "../assets/AppContexts";


const back_uri1 = import.meta.env.VITE_BACK_URI;


// ======================================================
// MOBILE CHECK
// ======================================================

const useIsMobile = () => {

  const [isMobile, setIsMobile] = useState(
    window.innerWidth <= 768
  );

  useEffect(() => {

    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    window.addEventListener(
      "resize",
      handleResize
    );

    return () => {
      window.removeEventListener(
        "resize",
        handleResize
      );
    };

  }, []);

  return isMobile;
};


// ======================================================
// CUSTOM NODE
// ======================================================

const CustomNode = ({ data }) => {

  const {
    label,
    type,
    isMobile
  } = data;


  const randomDelay = useMemo(
    () => Math.random() * 2,
    []
  );


  return (

    <div
      style={{
        position: "relative",

        margin: isMobile
          ? "10px"
          : "20px",

        background:
          type === "folder"
            ? "#3495d57b"
            : "#d5b32a74",

        border: "3px solid #fafafe",

        borderRadius: "20px",

        fontSize: isMobile
          ? "10px"
          : "22px",

        width: isMobile
          ? 160
          : 280,

        padding: isMobile
          ? 15
          : 30,

        textAlign: "center",

        fontWeight:
          type === "folder"
            ? "bold"
            : "normal",

        boxShadow:
          "6px 6px 5px rgba(141, 45, 45, 0.1)",

        color: "#ffffff",

        wordBreak: "break-word",

        animation:
          "float 3s ease-in-out infinite",

        animationDelay:
          `${randomDelay}s`,

        display: "flex",

        alignItems: "center",

        justifyContent: "center"
      }}
    >

      {/* TARGET HANDLE */}

      <Handle
        type="target"
        position={Position.Top}
        style={{
          opacity: 0,
          background: "transparent",
          border: "none"
        }}
      />


      {/* NODE NAME */}

      {label}


      {/* SOURCE HANDLE */}

      <Handle
        type="source"
        position={Position.Bottom}
        style={{
          opacity: 0,
          background: "transparent",
          border: "none"
        }}
      />

    </div>
  );
};


// ======================================================
// CREATE REACT FLOW LAYOUT
// ======================================================

const getLayoutedElements = (
  tree,
  isMobile
) => {

  const initialNodes = [];
  const initialEdges = [];


  const START_X = 0;

  const START_Y = 100;


  const X_SPACING =
    isMobile
      ? 200
      : 350;


  const Y_SPACING =
    isMobile
      ? 300
      : 450;


  // -----------------------------------------------
  // IMPORTANT SAFETY CHECK
  // -----------------------------------------------

  if (!tree) {

    return {
      nodes: [],
      edges: []
    };

  }


  // -----------------------------------------------
  // QUEUE
  // -----------------------------------------------

  const queue = [
    {
      node: tree,
      depth: 0,
      parentId: null
    }
  ];


  const nodesByDepth = {};


  // -----------------------------------------------
  // BUILD NODES
  // -----------------------------------------------

  while (queue.length > 0) {

    const {
      node,
      depth,
      parentId
    } = queue.shift();


    // Safety check
    if (!node) {
      continue;
    }


    // ---------------------------------------------
    // NODE ID
    // ---------------------------------------------

    const id =
      node.path === "/"
        ? "root"
        : node.path;


    // ---------------------------------------------
    // DEPTH ARRAY
    // ---------------------------------------------

    if (!nodesByDepth[depth]) {

      nodesByDepth[depth] = [];

    }


    // ---------------------------------------------
    // CREATE NODE
    // ---------------------------------------------

    const newNode = {

      id,

      type: "custom",

      data: {

        label: node.name,

        type: node.type,

        isMobile

      },

      position: {
        x: 0,
        y: 0
      }

    };


    initialNodes.push(
      newNode
    );


    nodesByDepth[depth].push(
      newNode
    );


    // ---------------------------------------------
    // CREATE EDGE
    // ---------------------------------------------

    if (parentId) {

      initialEdges.push({

        id:
          `e-${parentId}-${id}`,

        source:
          parentId,

        target:
          id,

        animated: true,

        style: {
          stroke: "#ffffff",
          strokeWidth: 2
        }

      });

    }


    // ---------------------------------------------
    // CHILDREN
    // ---------------------------------------------

    if (
      node.children &&
      node.children.length > 0
    ) {

      node.children.forEach(
        (child) => {

          if (!child) {
            return;
          }

          queue.push({

            node: child,

            depth:
              depth + 1,

            parentId:
              id

          });

        }
      );

    }

  }


  // ==================================================
  // POSITION NODES
  // ==================================================

  Object.keys(
    nodesByDepth
  ).forEach(
    (depth) => {

      const nodesInRow =
        nodesByDepth[depth];


      const totalNodes =
        nodesInRow.length;


      const totalRowWidth =
        (totalNodes - 1) *
        X_SPACING;


      nodesInRow.forEach(
        (node, index) => {

          const xPos =
            (index * X_SPACING) -
            (totalRowWidth / 2);


          const yPos =
            depth * Y_SPACING;


          node.position = {

            x:
              START_X + xPos,

            y:
              START_Y + yPos

          };

        }
      );

    }
  );


  return {
    nodes: initialNodes,
    edges: initialEdges
  };
};


// ======================================================
// FLOW CONTENT
// ======================================================

function FlowContent() {


  const {
    selectedId
  } = useContext(AppContext);


  // ==================================================
  // TREE DATA
  // ==================================================

  const [
    treeData,
    setTreeData
  ] = useState({

    tree: null

  });


  // ==================================================
  // GET TREE FROM BACKEND
  // ==================================================

  useEffect(() => {

    const getTree = async () => {

      try {

        console.log(
          "Fetching tree for:",
          selectedId
        );


        const res = await axios.post(

          `${back_uri1}/get/getTreeExt`,

          {
            projectId:
              selectedId
          }

        );


        console.log(
          "Tree API response:",
          res.data
        );


        const tree =
          res.data?.data?.tree;


        if (!tree) {

          console.error(
            "Tree not found in API response"
          );

          return;
        }


        console.log(
          "TREE:",
          tree
        );


        // ------------------------------------------
        // SET EXACT STRUCTURE
        // ------------------------------------------

        setTreeData({

          tree: tree

        });


      } catch (error) {

        console.error(
          "Error getting tree:",
          error
        );

      }

    };


    // Don't call API without project ID

    if (selectedId) {

      getTree();

    }

  }, [selectedId]);


  // ==================================================
  // MOBILE
  // ==================================================

  const isMobile =
    useIsMobile();


  // ==================================================
  // REACT FLOW
  // ==================================================

  const {
    fitView
  } = useReactFlow();


  // ==================================================
  // RESET STATE
  // ==================================================

  const [
    isResetting,
    setIsResetting
  ] = useState(false);


  // ==================================================
  // NODE TYPES
  // ==================================================

  const nodeTypes = useMemo(

    () => ({

      custom:
        CustomNode

    }),

    []

  );


  // ==================================================
  // CREATE INITIAL NODES
  // ==================================================

  const {
    nodes: initialNodes,
    edges: initialEdges

  } = useMemo(

    () => {

      // --------------------------------------------
      // IMPORTANT
      // API hasn't loaded yet
      // --------------------------------------------

      if (!treeData.tree) {

        return {

          nodes: [],

          edges: []

        };

      }


      // --------------------------------------------
      // TREE EXISTS
      // --------------------------------------------

      return getLayoutedElements(

        treeData.tree,

        isMobile

      );

    },


    // IMPORTANT:
    // treeData.tree MUST be here

    [
      treeData.tree,
      isMobile
    ]

  );


  // ==================================================
  // REACT FLOW STATES
  // ==================================================

  const [
    nodes,
    setNodes,
    onNodesChange
  ] = useNodesState(
    initialNodes
  );


  const [
    edges,
    setEdges,
    onEdgesChange
  ] = useEdgesState(
    initialEdges
  );


  // ==================================================
  // UPDATE REACT FLOW WHEN TREE CHANGES
  // ==================================================

  useEffect(() => {

    setNodes(
      initialNodes
    );

    setEdges(
      initialEdges
    );


    // Wait for React Flow to update

    setTimeout(() => {

      fitView({
        padding: 0.2
      });

    }, 50);


  }, [
    initialNodes,
    initialEdges,
    setNodes,
    setEdges,
    fitView
  ]);


  // ==================================================
  // RESET LAYOUT
  // ==================================================

  const onReset = useCallback(() => {

    setIsResetting(
      true
    );


    const resetNodes =
      initialNodes.map(
        (n) => ({

          ...n,

          position: {
            ...n.position
          }

        })
      );


    const resetEdges =
      initialEdges.map(
        (e) => ({
          ...e
        })
      );


    setNodes(
      resetNodes
    );


    setEdges(
      resetEdges
    );


    setTimeout(() => {

      fitView({

        padding: 0.2,

        duration: 600

      });

    }, 50);


    setTimeout(() => {

      setIsResetting(
        false
      );

    }, 650);


  }, [
    initialNodes,
    initialEdges,
    setNodes,
    setEdges,
    fitView
  ]);


  // ==================================================
  // RENDER
  // ==================================================

  return (

    <div
      className={
        `lksdjfghksjhbdcvjkhsdgfvjhss ${
          isResetting
            ? "smooth-transition"
            : ""
        }`
      }
    >

      <ReactFlow

        nodes={nodes}

        edges={edges}

        nodeTypes={nodeTypes}

        onNodesChange={
          onNodesChange
        }

        onEdgesChange={
          onEdgesChange
        }

        fitView

        fitViewOptions={{
          padding: 0.2
        }}

        minZoom={0.1}

        maxZoom={1.5}

        panOnScroll={true}

        selectionOnDrag={true}

        preventScrolling={true}

      >

        {/* ----------------------------------------
            CONTROLS
        ----------------------------------------- */}

        <Controls
          showInteractive={false}
        />


        {/* ----------------------------------------
            RESET BUTTON
        ----------------------------------------- */}

        <Panel
          position="top-left"

          style={{
            margin:
              isMobile
                ? "10px"
                : "20px"
          }}

        >

          <button

            onClick={onReset}

            style={{

              padding:
                isMobile
                  ? "10px 16px"
                  : "12px 24px",

              fontSize:
                isMobile
                  ? "12px"
                  : "14px",

              fontWeight:
                "bold",

              color:
                "#ffffff",

              backgroundColor:
                "#3495d5",

              border:
                "2px solid #fafafe",

              borderRadius:
                "30px",

              cursor:
                "pointer",

              boxShadow:
                "0 4px 6px rgba(0,0,0,0.3)",

              transition:
                "transform 0.1s, background-color 0.2s",

              WebkitTapHighlightColor:
                "transparent"

            }}

            onMouseOver={(e) =>
              e.target.style.backgroundColor =
                "#277ab3"
            }

            onMouseOut={(e) =>
              e.target.style.backgroundColor =
                "#3495d5"
            }

            onMouseDown={(e) =>
              e.target.style.transform =
                "scale(0.95)"
            }

            onMouseUp={(e) =>
              e.target.style.transform =
                "scale(1)"
            }

          >

            Reset Layout

          </button>

        </Panel>

      </ReactFlow>

    </div>

  );
}


// ======================================================
// MAIN COMPONENT
// ======================================================

export default function ProjectApp() {

  return (

    <ReactFlowProvider>

      <FlowContent />

    </ReactFlowProvider>

  );

}