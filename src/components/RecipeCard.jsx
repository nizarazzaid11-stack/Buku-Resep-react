import { Clock3, Heart, CalendarCheck, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
export default function RecipeCard({ recipe, onFavorite, onPlan }) {
  return <article className="recipe-card">
    <div className="recipe-image-wrap"><img src={recipe.image} alt={recipe.name} onError={e => {e.currentTarget.src="https://images.unsplash.com/photo-1547592180-85f173990554?w=900";}}/>
      <button className={`round-action ${recipe.favorite ? "liked" : ""}`} onClick={() => onFavorite(recipe.id)} aria-label="Toggle favorit"><Heart size={18} fill={recipe.favorite ? "currentColor" : "none"}/></button>
    </div>
    <div className="recipe-card-body"><div className="meta-row"><span className="pill">{recipe.category}</span><span className="time"><Clock3 size={15}/> {recipe.duration} menit</span></div>
      <Link className="recipe-title" to={`/explore/${recipe.id}`}>{recipe.name}</Link>
      <p className="recipe-description">{recipe.description}</p>
      <div className="card-footer"><button className={`text-action ${recipe.planned ? "planned" : ""}`} onClick={() => onPlan(recipe.id)}><CalendarCheck size={17}/>{recipe.planned ? "Masuk rencana" : "Rencanakan"}</button><Link className="arrow-link" to={`/explore/${recipe.id}`}>Detail <ArrowUpRight size={16}/></Link></div>
    </div>
  </article>;
}