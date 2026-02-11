import "./chart.css";
import {
  LineChart,
  Line,
  XAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function Chart({ title, data, dataKey, grid }) {
  return (
    <div className="chart">
      <h3 className="chartTitle">{title}</h3>
      <ResponsiveContainer width="100%" aspect={4 / 1}>
        <LineChart data={data}>
          <XAxis dataKey="name" stroke="#1D676C"></XAxis>
          <Line type="monotone" dataKey={dataKey} stroke="#1D676C" />
          <Tooltip />
          {grid && <CartesianGrid stroke="#e8f8f7" />}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
