import { useNavigate } from "react-router-dom";
import { BookOpen, Heart, Clock3, ArrowRight, ChefHat } from "lucide-react";
import StatCard from "../components/StatCard";
import CategoryChart from "../components/CategoryChart";
import RecipeCard from "../components/RecipeCard";
import Inspiration from "../components/Inspiration";
export default function Dashboard({recipes,onFavorite,onPlan}) {
  const navigate=useNavigate();
  const favorites=recipes.filter(r=>r.favorite);
  const average=recipes.length?Math.round(recipes.reduce((sum,r)=>sum+r.duration,0)/recipes.length):0;
  return <><main className="page-shell">
    <section className="hero"><div className="hero-copy"><span className="hero-kicker"><ChefHat size={17}/> DAPUR DIGITAL</span><h1>Mau masak<br/>apa hari ini?</h1><p>Simpan resep andalan dan temukan ide baru untuk masakan berikutnya.</p><button className="hero-button" onClick={()=>navigate("/explore")}>Buka koleksi <ArrowRight size={18}/></button></div><div className="hero-photo"/></section>
    <section className="stats-grid"><StatCard icon={BookOpen} label="Resep tersimpan" value={recipes.length}/><StatCard icon={Heart} label="Resep favorit" value={favorites.length} tone="pink"/><StatCard icon={Clock3} label="Rata-rata durasi" value={average} suffix=" menit" tone="yellow"/></section>
    <section className="dashboard-panels"><article className="panel category-panel"><div className="panel-heading"><div><h2>Resep per kategori</h2><p>Jumlah resep untuk tiap jenis masakan.</p></div></div><CategoryChart recipes={recipes}/></article>
      <article className="panel favorites-panel"><div className="panel-heading"><h2>Resep favorit</h2><button className="link-button" onClick={()=>navigate("/explore?favorite=true")}>Lihat semua <ArrowRight size={18}/></button></div>
        {favorites.length===0?<p className="muted">Belum ada resep favorit. Tandai resep dengan ikon hati.</p>:favorites.slice(0,3).map(r=><button className="favorite-row" key={r.id} onClick={()=>navigate(`/explore/${r.id}`)}><img src={r.image} alt=""/><span><b>{r.name}</b><small>{r.category} · {r.duration} menit</small></span><ArrowRight size={18}/></button>)}
      </article></section>
    <section className="section-block"><div className="section-heading"><div><p className="eyebrow">YOUR COLLECTION</p><h2>Resep pilihan</h2><p>Resep yang tersimpan di buku masakmu.</p></div><button className="link-button" onClick={()=>navigate("/explore")}>Semua resep <ArrowRight size={18}/></button></div>
      {recipes.length===0?<div className="empty-state">Belum ada resep. Tambahkan resep pertamamu di menu Kelola.</div>:<div className="recipe-grid">{recipes.slice(0,3).map(r=><RecipeCard key={r.id} recipe={r} onFavorite={onFavorite} onPlan={onPlan}/>)}</div>}
    </section><Inspiration/>
  </main></>;
}