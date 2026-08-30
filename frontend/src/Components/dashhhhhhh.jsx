import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer
} from "recharts";

const data = [
  { name: "No Issue", value: 60 },
  { name: "Medium", value: 25 },
  { name: "High", value: 15 },
];

const COLORS = ["#139440", "#ffa200", "#fe0000"];

export default function DashboardDonut() {

  return (
    <div
      className="donutmm"
      style={{
        width: "150px",
        height: "150px",
        position: "absolute",
        display:"flex",
         margin: "5px"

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
                  {value}%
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
          100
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