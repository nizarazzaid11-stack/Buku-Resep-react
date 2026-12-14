export default function StatCard({ icon: Icon, label, value, suffix, tone = "green" }) {
  return <article className="stat-card"><span className={`stat-icon ${tone}`}><Icon size={25}/></span><div><p>{label}</p><strong>{value}<small>{suffix}</small></strong></div></article>;
}