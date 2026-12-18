import { Link } from "react-router-dom";
import Breadcrumbs from "../components/Breadcrumbs.jsx";

const CONTACTS = [
  { title: "Мастерская", value: "Учебная, вымышленная. Адрес ничего не значит." },
  { title: "Телефон", value: "+7 900 000-00-00" },
  { title: "Почта", value: "bipki@example.com" },
  { title: "Часы", value: "Пн–Пт, 10:00–19:00" }
];

export default function ContactsPage() {
  return (
    <div className="container section">
      <Breadcrumbs items={[{ label: "Главная", to: "/" }, { label: "Контакты" }]} />

      <h1>Контакты</h1>
      <p className="lead">
        Магазин отвечает только на то, что можно проверить на полке. Заявки принимаются через
        форму, звонки — по указанному номеру.
      </p>

      <div className="catalog-layout" style={{ marginTop: "1.5rem" }}>
        <div className="panel">
          <h2 style={{ fontSize: "1.1rem" }}>Как связаться</h2>
          <div className="stack" style={{ gap: "0.85rem" }}>
            {CONTACTS.map((item) => (
              <div key={item.title}>
                <p className="filter-title" style={{ margin: 0 }}>
                  {item.title}
                </p>
                <p style={{ margin: 0 }}>{item.value}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="panel">
          <h2 style={{ fontSize: "1.1rem" }}>Оставить заявку</h2>
          <p className="muted">
            Все обращения идут через форму заявки: она проверяет поля и показывает результат.
            Отдельного сервера у магазина нет.
          </p>
          <div className="cluster">
            <Link className="btn btn-primary btn-sm" to="/order">
              Перейти к форме
            </Link>
            <Link className="btn btn-outline btn-sm" to="/catalog">
              Смотреть витрину
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
