import { Link } from "react-router-dom";
import StateMessage from "../components/StateMessage.jsx";

export default function NotFoundPage() {
  return (
    <div className="container section">
      <StateMessage
        title="404. Страница не найдена"
        text="Такого маршрута в магазине нет. Бипка, возможно, и существует, а вот эта страница — нет."
      >
        <Link className="btn btn-primary btn-sm" to="/">
          На главную
        </Link>
        <Link className="btn btn-outline btn-sm" to="/catalog">
          В каталог
        </Link>
      </StateMessage>
    </div>
  );
}
