import { useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { useParams, Link } from "react-router-dom";
import RecipeCard from "../components/RecipeCard";
const categories=["Semua kategori","Indonesia","Italia","Asia Timur","Amerika","Dessert","Lainnya"];
export function Explore({recipes,onFavorite,onPlan}) {
  const [query,setQuery]=useState(""); const [category,setCategory]=useState("Semua kategori"); const [onlyFav,setOnlyFav]=useState(false);
  const filtered=useMemo(()=>recipes.filter(r=>r.name.toLowerCase().includes(query.toLowerCase())&&(category==="Semua kategori"||r.category===category)&&(!onlyFav||r.favorite)),[recipes,query,category,onlyFav]);
  return <main className="page-shell inner-page"><div className="page-title"><p className="eyebrow">RECIPE COLLECTION</p><h1>Koleksi resep</h1><p>Temukan dan buka resep yang ingin kamu coba.</p></div>
    <div className="filter-bar"><label className="search-box"><Search size={19}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Cari nama resep..."/></label><label className="select-filter"><SlidersHorizontal size={18}/><select value={category} onChange={e=>setCategory(e.target.value)}>{categories.map(c=><option key={c}>{c}</option>)}</select></label><label className="favorite-filter"><input type="checkbox" checked={onlyFav} onChange={e=>setOnlyFav(e.target.checked)}/> Favorit saja</label></div>
    <p className="result-count">Menampilkan <b>{filtered.length}</b> dari {recipes.length} resep</p>
    {filtered.length===0?<div className="empty-state">Tidak ada resep yang cocok. Coba kata kunci atau filter lain.</div>:<div className="recipe-grid">{filtered.map(r=><RecipeCard key={r.id} recipe={r} onFavorite={onFavorite} onPlan={onPlan}/>)}</div>}
  </main>;
}
export function RecipeDetail({recipes,onFavorite,onPlan}) {
  const {id}=useParams(); const recipe=recipes.find(r=>r.id===id);
  if(!recipe)return <main className="page-shell inner-page"><div className="empty-state"><h2>Resep tidak ditemukan</h2><p>Data resep dengan ID tersebut tidak tersedia.</p><Link className="primary-btn inline-btn" to="/explore">Kembali ke koleksi</Link></div></main>;
  return <main className="page-shell inner-page"><Link to="/explore" className="back-link">← Kembali ke koleksi</Link><div className="detail-layout"><img className="detail-image" src={recipe.image} alt={recipe.name}/><div className="detail-main"><span className="pill">{recipe.category}</span><h1>{recipe.name}</h1><p>{recipe.description}</p><div className="detail-facts"><span>◷ {recipe.duration} menit</span><span>♧ {recipe.servings} porsi</span><span>{recipe.difficulty}</span></div><div className="detail-actions"><button className="secondary-btn" onClick={()=>onFavorite(recipe.id)}>{recipe.favorite?"♥ Favorit":"♡ Tambah favorit"}</button><button className="primary-btn" onClick={()=>onPlan(recipe.id)}>{recipe.planned?"✓ Sudah direncanakan":"+ Rencanakan masak"}</button></div></div></div><div className="detail-columns"><section className="panel"><h2>Bahan-bahan</h2><ul className="ingredient-list">{recipe.ingredients.map((x,i)=><li key={i}>{x}</li>)}</ul></section><section className="panel"><h2>Langkah memasak</h2><ol className="step-list">{recipe.steps.map((x,i)=><li key={i}>{x}</li>)}</ol></section></div></main>;
}