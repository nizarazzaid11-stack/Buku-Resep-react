import { Bar } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Tooltip, Legend } from "chart.js";
ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);
export default function CategoryChart({ recipes }) {
  const categories = [...new Set(recipes.map(r=>r.category))];
  const counts = categories.map(c=>recipes.filter(r=>r.category===c).length);
  return <div className="chart-box"><Bar data={{labels:categories,datasets:[{label:"Jumlah resep",data:counts,backgroundColor:"#647d3c",borderRadius:8,borderSkipped:false,barThickness:24}]}} options={{indexAxis:"y",responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},scales:{x:{beginAtZero:true,ticks:{precision:0},grid:{color:"#e8e1d2"}},y:{grid:{display:false}}}}}/></div>;
}