import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer } from "recharts";




const monthlyData = [
  { month: "Jan", front: 4000, back: 7000 },
  { month: "Feb", front: 2000, back: 9000 },
  { month: "Mar", front: 3000, back: 5000 },
  { month: "Apr", front: 4500, back: 8000 },
  { month: "May", front: 2000, back: 8000 },
  { month: "Jun", front: 2200, back: 6000 },
  { month: "Jul", front: 3000, back: 6000 },
  { month: "Aug", front: 4200, back: 9000 },
  { month: "Sep", front: 8000, back: 9500 },
  { month: "Oct", front: 4200, back: 5500 },
  { month: "Nov", front: 5500, back: 7500 },
  { month: "Dec", front: 4000, back: 7500 },
];

const yearlyData = [
  { month: "2021", front: 5000, back: 7000 },
  { month: "2022", front: 6500, back: 8000 },
  { month: "2023", front: 4200, back: 6000 },
  { month: "2024", front: 7800, back: 9000 },
  { month: "2025", front: 8200, back: 9500 },
];

export default function SalesChart({ view = "Monthly" }) {
  const data = view === "Yearly" ? yearlyData : monthlyData;

  return (
    <ResponsiveContainer width="100%" height={320}>
      <BarChart
        data={data}
        barGap={-40}
        barCategoryGap={32}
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
          dataKey="month"
          axisLine={false}
          tickLine={false}
          tick={{ fontSize: 13, fill: "#475569" }}
        />

        <YAxis
          axisLine={false}
          tickLine={false}
          ticks={[0, 2500, 5000, 7500, 10000]}
          domain={[0, 10000]}
          tickFormatter={(v) => `$${v}`}
          tick={{ fontSize: 12, fill: "#64748b" }}
          width={50}
        />


        <Bar
          dataKey="back"
          fill="url(#stripePattern)"
          barSize={40}
          radius={[4, 4, 1, 1]}
        />


        <Bar
          dataKey="front"
          fill="url(#frontGradient)"
          barSize={40}
          radius={[4, 4, 1, 1]}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}
