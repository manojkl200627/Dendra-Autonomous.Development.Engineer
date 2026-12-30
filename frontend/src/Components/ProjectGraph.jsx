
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
          : "9px",

        background:
          type === "folder"
            ? "var(--wash)"
            : "var(--panel)",

        border: "2px solid var(--mint)",

        borderRadius: "9px",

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



      <Handle
        type="target"
        position={Position.Top}
        style={{
          opacity: 0,
          background: "transparent",
          border: "none"
        }}
      />




      {label}


      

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


  if (!tree) {

    return {
      nodes: [],
      edges: []
    };

  }


  const queue = [
    {
      node: tree,
      depth: 0,
      parentId: null
    }
  ];


  const nodesByDepth = {};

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

    const id =
      node.path === "/"
        ? "root"
        : node.path;

    if (!nodesByDepth[depth]) {

      nodesByDepth[depth] = [];

    }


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
          stroke: "var(--mint)",
          strokeWidth: 2
        }

      });

    }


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
function FlowContent() {


  const {
    selectedId
  } = useContext(AppContext);

  const [
    treeData,
    setTreeData
  ] = useState({

    tree: null

  });


  const [failed,setFailed]=useState(false)
  useEffect(() => {

    const getTree = async () => {
      setFailed(false)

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

          setFailed(true);console.error(
            "Tree not found in API response"
          );

          return;
        }


        console.log(
          "TREE:",
          tree
        );


        setTreeData({

          tree: tree

        });


      } catch (error) {

        setFailed(true);console.error(
          "Error getting tree:",
          error
        );

      }

    };

    if (selectedId) {

      getTree();

    }

  }, [selectedId]);


  const isMobile =
    useIsMobile();


  const {
    fitView
  } = useReactFlow();

  const [
    isResetting,
    setIsResetting
  ] = useState(false);


  const nodeTypes = useMemo(

    () => ({

      custom:
        CustomNode

    }),

    []

  );

  const {
    nodes: initialNodes,
    edges: initialEdges

  } = useMemo(

    () => {

      if (!treeData.tree) {

        return {

          nodes: [],

          edges: []

        };

      }


      return getLayoutedElements(

        treeData.tree,

        isMobile

      );

    },


    [
      treeData.tree,
      isMobile
    ]

  );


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


  useEffect(() => {

    setNodes(
      initialNodes
    );

    setEdges(
      initialEdges
    );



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

      {failed && <p role="alert">Could not load the tree. Reopen Tree to retry.</p>}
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

        <Controls
          showInteractive={false}
        />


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


export default function ProjectApp() {

  return (

    <ReactFlowProvider>

      <FlowContent />

    </ReactFlowProvider>

  );

}