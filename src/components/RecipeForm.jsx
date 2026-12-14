import { useEffect, useState } from "react";
const empty = { name:"", category:"Indonesia", duration:"30", servings:"2", difficulty:"Mudah", image:"", description:"", ingredients:"", steps:"" };
export default function RecipeForm({ initialRecipe, onSave, onCancel }) {
  const [form, setForm] = useState(empty);
  const [error, setError] = useState("");
  useEffect(() => {
    if (initialRecipe) setForm({...initialRecipe, duration:String(initialRecipe.duration), servings:String(initialRecipe.servings), ingredients:initialRecipe.ingredients.join("\n"), steps:initialRecipe.steps.join("\n")});
    else setForm(empty);
  }, [initialRecipe]);
  const change = e => setForm({...form, [e.target.name]:e.target.value});
  function submit(e) {
    e.preventDefault();
    if (!form.name.trim() || !form.description.trim() || !form.ingredients.trim() || !form.steps.trim()) { setError("Lengkapi nama, deskripsi, bahan, dan langkah memasak."); return; }
    if (Number(form.duration) < 1 || Number(form.servings) < 1) { setError("Durasi dan porsi harus lebih dari 0."); return; }
    setError("");
    onSave({...form, duration:Number(form.duration), servings:Number(form.servings), ingredients:form.ingredients.split("\n").map(x=>x.trim()).filter(Boolean), steps:form.steps.split("\n").map(x=>x.trim()).filter(Boolean), image:form.image.trim() || "https://images.unsplash.com/photo-1547592180-85f173990554?w=900"});
  }
  return <form className="recipe-form" onSubmit={submit}>
    <div className="form-grid">
      <label>Nama resep *<input name="name" value={form.name} onChange={change} placeholder="Contoh: Nasi goreng spesial"/></label>
      <label>Kategori<select name="category" value={form.category} onChange={change}>{["Indonesia","Italia","Asia Timur","Amerika","Dessert","Lainnya"].map(x=><option key={x}>{x}</option>)}</select></label>
      <label>Durasi (menit)<input type="number" min="1" name="duration" value={form.duration} onChange={change}/></label>
      <label>Jumlah porsi<input type="number" min="1" name="servings" value={form.servings} onChange={change}/></label>
      <label>Tingkat kesulitan<select name="difficulty" value={form.difficulty} onChange={change}><option>Mudah</option><option>Sedang</option><option>Sulit</option></select></label>
      <label className="wide">URL foto<input name="image" value={form.image} onChange={change} placeholder="https://... (opsional)"/></label>
      <label className="wide">Deskripsi *<textarea name="description" value={form.description} onChange={change} rows="2" placeholder="Ceritakan singkat resep ini"/></label>
      <label className="wide">Bahan-bahan *<textarea name="ingredients" value={form.ingredients} onChange={change} rows="4" placeholder="Satu bahan per baris"/></label>
      <label className="wide">Langkah memasak *<textarea name="steps" value={form.steps} onChange={change} rows="4" placeholder="Satu langkah per baris"/></label>
    </div>
    {error && <p className="form-error">{error}</p>}
    <div className="form-actions"><button type="button" className="secondary-btn" onClick={onCancel}>Batal</button><button className="primary-btn" type="submit">Simpan resep</button></div>
  </form>;
}