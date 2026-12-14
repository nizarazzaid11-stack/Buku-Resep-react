import { useMemo } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import { Explore, RecipeDetail } from "./pages/Explore";
import Manage from "./pages/Manage";
import About from "./pages/About";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { seedRecipes } from "./data/seedRecipes";
function NotFound(){return <main className="page-shell inner-page"><div className="empty-state"><h1>Halaman tidak ditemukan</h1><p>Alamat yang kamu buka tidak tersedia.</p><a className="primary-btn inline-btn" href="/">Kembali ke beranda</a></div></main>}
export default function App(){
  const [recipes,setRecipes]=useLocalStorage("buku-resep-data-v1",seedRecipes);
  function toggleFavorite(id){setRecipes(old=>old.map(r=>r.id===id?{...r,favorite:!r.favorite}:r));}
  function togglePlan(id){setRecipes(old=>old.map(r=>r.id===id?{...r,planned:!r.planned}:r));}
  function saveRecipe(data,id){if(id)setRecipes(old=>old.map(r=>r.id===id?{...r,...data}:r));else setRecipes(old=>[{...data,id:crypto.randomUUID(),favorite:false,planned:false},...old]);}
  function deleteRecipe(id){setRecipes(old=>old.filter(r=>r.id!==id));}
  return <><Navbar/><Routes>
    <Route path="/" element={<Dashboard recipes={recipes} onFavorite={toggleFavorite} onPlan={togglePlan}/>}/>
    <Route path="/explore" element={<Explore recipes={recipes} onFavorite={toggleFavorite} onPlan={togglePlan}/>}/>
    <Route path="/explore/:id" element={<RecipeDetail recipes={recipes} onFavorite={toggleFavorite} onPlan={togglePlan}/>}/>
    <Route path="/manage" element={<Manage recipes={recipes} onSave={saveRecipe} onDelete={deleteRecipe} onPlan={togglePlan}/>}/>
    <Route path="/about" element={<About/>}/><Route path="*" element={<NotFound/>}/>
  </Routes><footer className="footer">Buku Resep <span>·</span> Temukan inspirasi dari dapurmu sendiri.</footer></>;
}