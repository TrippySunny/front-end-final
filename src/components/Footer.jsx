import { Link } from "react-router-dom";

const FOOTER_LINKS = [
  { to: "/", label: "Главная" },
  { to: "/catalog", label: "Каталог" },
  { to: "/order", label: "Заявка" },
  { to: "/cart", label: "Корзина" },
  { to: "/about", label: "О бипке" },
  { to: "/contacts", label: "Контакты" }
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <p style={{ fontWeight: 700, margin: "0 0 0.25rem" }}>Бипки</p>
          <p className="muted" style={{ margin: 0 }}>
            Фигурки объекта, которого нет. SPA на React + Vite.
          </p>
        </div>
        <nav className="cluster" aria-label="Навигация в подвале">
          {FOOTER_LINKS.map((link) => (
            <Link key={link.to} className="nav-link" to={link.to}>
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
