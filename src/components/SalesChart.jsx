import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer } from "recharts";


const monthlyData = [
  { label: "Jan", front: 4000, back: 7000 },
  { label: "Feb", front: 2000, back: 9000 },
  { label: "Mar", front: 3000, back: 5000 },
  { label: "Apr", front: 4500, back: 8000 },
  { label: "May", front: 2000, back: 9000 },
  { label: "Jun", front: 2200, back: 6000 },
  { label: "Jul", front: 3000, back: 6000 },
  { label: "Aug", front: 4200, back: 10000 },
  { label: "Sep", front: 8000, back: 9000 },
  { label: "Oct", front: 4200, back: 5500 },
  { label: "Nov", front: 5500, back: 7500 },
  { label: "Dec", front: 4000, back: 7500 },
];

const yearlyData = [
  { label: "2021", front: 5000, back: 7000 },
  { label: "2022", front: 6500, back: 8500 },
  { label: "2023", front: 4200, back: 6000 },
  { label: "2024", front: 8000, back: 10000 },
  { label: "2025", front: 8500, back: 11000 },
];

export default function SalesChart({ filter = "Monthly" }) {
  const data = filter === "Yearly" ? yearlyData : monthlyData;

  const barSize = filter === "Yearly" ? 50 : 30;

  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart
        key={filter}
        data={data}
        barGap={-barSize}
        barSize={barSize}
        barCategoryGap="20%"
        margin={{ top: 20, right: 10, left: 10, bottom: 10 }}
      >

        <defs>

          <linearGradient id="frontGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="38%" stopColor="#8061DB61" />
            <stop offset="94%" stopColor="#8061DBF0" />
          </linearGradient>


          <pattern
            id="stripePattern"
            width="6"
            height="6"
            patternUnits="userSpaceOnUse"
          >
            <rect width="6" height="6" fill="#FEFDFF" fillOpacity="0.5" />
            <rect
              x="0"
              y="0"
              width="2"
              height="9"
              fill="#E6E5FB"
              fillOpacity="0.5"
            />
          </pattern>
        </defs>


        <XAxis
          dataKey="label"
          axisLine={false}
          tickLine={false}
          tick={{ fontSize: 13, fill: "#475569" }}
        />

        <YAxis
          axisLine={false}
          tickLine={false}
          tickFormatter={(v) => `$${v}`}
          tick={{ fontSize: 12, fill: "#64748b" }}
          width={50}
        />


        <Bar
          dataKey="back"
          fill="url(#stripePattern)"
          radius={[4, 4, 1, 1]}
        />


        <Bar
          dataKey="front"
          fill="url(#frontGradient)"
          radius={[4, 4, 1, 1]}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}
