// import {
//   PieChart,
//   Pie,
//   Cell,
//   ResponsiveContainer
// } from "recharts";
// import { AppContext } from "../assets/AppContexts";
// import { useContext } from "react";


// export default function DashboardDonut() {

// const { highdata,
//                 lowData,
//                 NormalData } = useContext(AppContext);

// const data = [
//   { name: "No Issue", value: NormalData },
//   { name: "Medium", value: lowData },
//   { name: "High", value: highdata },
// ];

// const COLORS = ["#139440", "#ffa200", "#fe0000"];
//   return (
//     <div
//       className="donutmm"
//       style={{
//         width: "150px",
//         height: "150px",
//         position: "absolute",
//         display:"flex",
//          margin: "5px"

//       }}
//     >

//       <ResponsiveContainer width="100%" height="100%">
//         <PieChart>

//           <Pie
//             data={data}
//             dataKey="value"
//             innerRadius={35}
//             outerRadius={70}

//             label={({
//               cx,
//               cy,
//               midAngle,
//               innerRadius,
//               outerRadius,
//               value
//             }) => {

//               const RADIAN = Math.PI / 180;

//               const radius =
//                 innerRadius +
//                 (outerRadius - innerRadius) * 0.5;

//               const x =
//                 cx +
//                 radius *
//                   Math.cos(-midAngle * RADIAN);

//               const y =
//                 cy +
//                 radius *
//                   Math.sin(-midAngle * RADIAN);

//               return (
//                 <text
//                   x={x}
//                   y={y}
//                   fill="white"
//                   textAnchor="middle"
//                   dominantBaseline="central"
//                   fontSize="10px"
//                   fontWeight="bold"
//                 >
//                   {value}%
//                 </text>
//               );
//             }}

//             labelLine={false}
//           >

//             {data.map((item, index) => (
//               <Cell
//                 key={index}
//                 fill={COLORS[index]}
//               />
//             ))}

//           </Pie>

//         </PieChart>
//       </ResponsiveContainer>


//       {/* CENTER */}
//       <div
//         style={{
//           position: "absolute",
//           inset: 0,
//           display: "flex",
//           alignItems: "center",
//           justifyContent: "center",
//           flexDirection: "column",
//           pointerEvents: "none"
//         }}
//       >

//         <span
//           style={{
//             fontSize: "14px",
//             fontWeight: "bold"
//           }}
//         >
//           { highdata +lowData+NormalData}
//         </span>

//         <span
//           style={{
//             fontSize: "8px",
//             color: "#ffffff"
//           }}
//         >
//           Functions
//         </span>

//       </div>

//     </div>
//   );
// }


import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer
} from "recharts";

import { AppContext } from "../assets/AppContexts";
import { useContext } from "react";

export default function DashboardDonut() {

  const {
    highdata,
    lowData,
    NormalData,
    totalContextttt
  } = useContext(AppContext);

  const total = totalContextttt + 0;

  const data = [
    { name: "No Issue", value: NormalData },
    { name: "Medium", value: lowData },
    { name: "High", value: highdata },
  ];

  const COLORS = [
    "#4efe8cad",
    "#ffc35bcc",
    "#fe00009a"
  ];

  return (
    <div
      className="donutmm"
      style={{
        width: "150px",
        height: "150px",
        position: "relative",
        display: "flex",
        margin: "5px",
        
      }}
    >

      <ResponsiveContainer width="100%" height="100%">
        <PieChart>

          <Pie
            data={data}
            dataKey="value"
            innerRadius={35}
            outerRadius={70}

            label={({
              cx,
              cy,
              midAngle,
              innerRadius,
              outerRadius,
              value
            }) => {

              // Don't show labels when there is no data
              if (total === 0 || value === 0) {
                return null;
              }

              const RADIAN = Math.PI / 180;

              const radius =
                innerRadius +
                (outerRadius - innerRadius) * 0.5;

              const x =
                cx +
                radius *
                Math.cos(-midAngle * RADIAN);

              const y =
                cy +
                radius *
                Math.sin(-midAngle * RADIAN);

              const percentage =
                Math.round((value / total) * 100);

              return (
                <text
                  x={x}
                  y={y}
                  fill="white"
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize="10px"
                  fontWeight="bold"
                >
                  {percentage}%
                </text>
              );
            }}

            labelLine={false}
          >

            {data.map((item, index) => (
              <Cell
                key={index}
                fill={COLORS[index]}
              />
            ))}

          </Pie>

        </PieChart>
      </ResponsiveContainer>


      {/* CENTER */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
          pointerEvents: "none"
        }}
      >

        <span
          style={{
            fontSize: "14px",
            fontWeight: "bold"
          }}
        >
          {total}
        </span>

        <span
          style={{
            fontSize: "8px",
            color: "#ffffff"
          }}
        >
          Functions
        </span>

      </div>

    </div>
  );
}