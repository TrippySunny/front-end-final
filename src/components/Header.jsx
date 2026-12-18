import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { useFavorites } from "../context/FavoritesContext.jsx";
import { useTheme } from "../context/ThemeContext.jsx";
import { assetUrl } from "../utils/productUtils.js";
import Icon from "./Icon.jsx";

const NAV_ITEMS = [
  { to: "/", label: "Главная", end: true },
  { to: "/catalog", label: "Каталог" },
  { to: "/order", label: "Заявка" },
  { to: "/about", label: "О бипке" },
  { to: "/contacts", label: "Контакты" }
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const { totalCount } = useCart();
  const { ids } = useFavorites();
  const { theme, toggleTheme } = useTheme();

  const closeMenu = () => setOpen(false);

  return (
    <header className="site-header">
      <div className="container nav">
        <Link className="nav-brand" to="/" onClick={closeMenu}>
          <img src={assetUrl("images/mark.svg")} width="30" height="30" alt="" />
          <span>Бипки</span>
        </Link>

        <nav className={`nav-links${open ? " open" : ""}`} aria-label="Основная навигация">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={closeMenu}
              className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            className="icon-btn"
            type="button"
            onClick={toggleTheme}
            aria-label="Переключить тему"
            title="Переключить тему"
          >
            <Icon name={theme === "dark" ? "sun" : "moon"} />
          </button>

          <Link className="icon-btn" to="/favorites" aria-label="Избранное" title="Избранное">
            <Icon name="heart" />
            {ids.length > 0 && <span className="nav-count">{ids.length}</span>}
          </Link>

          <Link className="icon-btn" to="/cart" aria-label="Корзина" title="Корзина">
            <Icon name="cart" />
            {totalCount > 0 && <span className="nav-count">{totalCount}</span>}
          </Link>

          <Link className="btn btn-primary btn-sm" to="/order" onClick={closeMenu}>
            Заявка
          </Link>

          <button
            className="nav-toggle"
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-label="Меню"
            aria-expanded={open}
          >
            <Icon name={open ? "close" : "menu"} />
          </button>
        </div>
      </div>
    </header>
  );
}
