import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
} from "chart.js";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement);

export default function Chart({ data }) {
  const chartData = {
    labels: data.map((p) => new Date(p[0]).toLocaleDateString()),
    datasets: [
      {
        label: "Price",
        data: data.map((p) => p[1]),
        borderWidth: 2,
      },
    ],
  };

  return <Line data={chartData} />;
}