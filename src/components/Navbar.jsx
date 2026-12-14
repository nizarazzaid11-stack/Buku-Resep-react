import { BookOpen, House, BookMarked, ListChecks, Info, Plus } from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
export default function Navbar() {
  const navigate = useNavigate();
  const linkClass = ({ isActive }) => `nav-link ${isActive ? "active" : ""}`;
  return <header className="navbar">
    <NavLink to="/" className="brand"><span className="brand-icon"><BookOpen size={25}/></span><b>Buku Resep</b></NavLink>
    <nav className="nav-center">
      <NavLink to="/" end className={linkClass}><House size={19}/> Beranda</NavLink>
      <NavLink to="/explore" className={linkClass}><BookMarked size={19}/> Koleksi</NavLink>
      <NavLink to="/manage" className={linkClass}><ListChecks size={19}/> Kelola</NavLink>
      <NavLink to="/about" className={linkClass}><Info size={19}/> Tentang</NavLink>
    </nav>
    <button className="primary-btn nav-add" onClick={() => navigate("/manage")}><Plus size={20}/> Tambah resep</button>
  </header>;
}