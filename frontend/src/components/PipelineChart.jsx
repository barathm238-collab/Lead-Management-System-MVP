import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

export default function PipelineChart({ data }) {

  const chartData = data.map((item) => ({
    stage: item._id,
    value: item.count
  }));

  return (
    <div className="bg-white p-6 rounded-xl shadow h-[350px]">

      <h3 className="text-lg font-semibold mb-4">
        Pipeline Distribution
      </h3>

      <ResponsiveContainer width="100%" height="90%">
        <BarChart data={chartData}>
          <XAxis dataKey="stage" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="value" fill="#6D2E3A" />
        </BarChart>
      </ResponsiveContainer>

    </div>
  );
}