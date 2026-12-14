import { useEffect, useState } from "react";
import { ChevronDown, Clock3, LoaderCircle, Sparkles } from "lucide-react";
export default function Inspiration() {
  const [ideas,setIdeas] = useState([]);
  const [status,setStatus] = useState("loading");
  const [open,setOpen] = useState({});
  useEffect(() => {
    let active = true;
    fetch("https://dummyjson.com/recipes?limit=3")
      .then(res => { if(!res.ok) throw new Error("Request gagal"); return res.json(); })
      .then(data => { if(active){setIdeas(data.recipes || []);setStatus("success");} })
      .catch(() => { if(active)setStatus("error"); });
    return () => { active=false; };
  },[]);
  return <section className="section-block"><div className="section-heading"><div><p className="eyebrow">COOK SOMETHING NEW</p><h2>Inspirasi memasak</h2><p>Tiga ide untuk dicoba saat ingin masak sesuatu yang baru.</p></div><span className="api-tag"><Sparkles size={16}/> Dari API</span></div>
    {status==="loading" && <div className="notice"><LoaderCircle className="spin"/> Mengambil inspirasi resep...</div>}
    {status==="error" && <div className="notice">Inspirasi belum dapat dimuat. Periksa koneksi internet, koleksi resep lokal tetap bisa digunakan.</div>}
    {status==="success" && <div className="inspiration-grid">{ideas.map((item,i)=><article className="inspiration-card" key={item.id}><img src={item.image} alt={item.name}/><div className="inspiration-content"><div className="meta-row"><span className="pill">{item.cuisine || "Inspirasi"}</span><span className="time"><Clock3 size={15}/> {item.cookTimeMinutes || 30} menit</span></div><h3>{item.name}</h3><button className="expand-btn" onClick={()=>setOpen({...open,[item.id]:!open[item.id]})}>Lihat bahan dan langkah <ChevronDown size={18}/></button>{open[item.id]&&<div className="api-details"><b>Bahan utama</b><p>{(item.ingredients||[]).slice(0,5).join(", ")}</p><b>Langkah awal</b><p>{(item.instructions||[])[0] || "Lihat detail resep di sumber inspirasi."}</p></div>}</div></article>)}</div>}
  </section>;
}