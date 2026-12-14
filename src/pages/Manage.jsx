import { useState } from "react";
import { Pencil, Trash2, Plus, CalendarCheck } from "lucide-react";
import RecipeForm from "../components/RecipeForm";
export default function Manage({recipes,onSave,onDelete,onPlan}) {
  const [editing,setEditing]=useState(null); const [adding,setAdding]=useState(false);
  function save(data){onSave(data,editing?.id);setEditing(null);setAdding(false);}
  function remove(id){if(window.confirm("Yakin ingin menghapus resep ini?"))onDelete(id);}
  return <main className="page-shell inner-page"><div className="page-title manage-title"><div><p className="eyebrow">YOUR KITCHEN</p><h1>Kelola resep</h1><p>Tambah, edit, dan atur resep pribadimu.</p></div><button className="primary-btn" onClick={()=>{setEditing(null);setAdding(!adding)}}><Plus size={18}/> Tambah resep</button></div>
    {(adding||editing)&&<section className="panel form-panel"><div className="panel-heading"><h2>{editing?"Edit resep":"Resep baru"}</h2></div><RecipeForm initialRecipe={editing} onSave={save} onCancel={()=>{setAdding(false);setEditing(null)}}/></section>}
    <section className="panel manage-panel"><div className="panel-heading"><h2>Daftar resep <span className="count-badge">{recipes.length}</span></h2></div>{recipes.length===0?<div className="empty-state">Belum ada resep tersimpan.</div>:<div className="manage-list">{recipes.map(r=><div className="manage-row" key={r.id}><img src={r.image} alt=""/><div className="manage-info"><b>{r.name}</b><small>{r.category} · {r.duration} menit · {r.difficulty}</small></div><button className={`icon-btn ${r.planned?"selected":""}`} title="Rencana masak" onClick={()=>onPlan(r.id)}><CalendarCheck size={18}/></button><button className="icon-btn" title="Edit" onClick={()=>{setAdding(false);setEditing(r)}}><Pencil size={18}/></button><button className="icon-btn danger" title="Hapus" onClick={()=>remove(r.id)}><Trash2 size={18}/></button></div>)}</div>}</section>
  </main>;
}