import { Link } from "react-router-dom";
import Breadcrumbs from "../components/Breadcrumbs.jsx";

const FACTS = [
  {
    title: "Что продаётся",
    text: "Не сама бипка, а фигурка — материальная попытка её представить. Объект остаётся за кадром."
  },
  {
    title: "Почему так",
    text: "Если дать бипке понятное описание, она превратится в обычный товар. Магазин держит её неопознанной."
  },
  {
    title: "Что с доставкой",
    text: "Курьер привозит коробку с фигуркой. Бипка в коробку не помещается, потому что её нет."
  }
];

export default function AboutPage() {
  return (
    <div className="container section">
      <Breadcrumbs items={[{ label: "Главная", to: "/" }, { label: "О бипке" }]} />

      <h1>Что такое бипка</h1>
      <p className="lead">
        Бипка — объект без тела. Его нельзя потрогать, взвесить и положить в коробку. Магазин
        «Бипки» продаёт геометрические модели попыток её представить: у каждой есть форма, но нет
        смысла.
      </p>

      <div className="grid grid-3" style={{ marginTop: "1.5rem" }}>
        {FACTS.map((fact) => (
          <article key={fact.title} className="panel">
            <h2 style={{ fontSize: "1.1rem" }}>{fact.title}</h2>
            <p className="muted" style={{ margin: 0 }}>
              {fact.text}
            </p>
          </article>
        ))}
      </div>

      <div className="panel" style={{ marginTop: "1.5rem" }}>
        <h2 style={{ fontSize: "1.2rem" }}>Как это связано с контрольной работой</h2>
        <p className="muted">
          Это SPA на React + Vite. Предметная область повторяет магазин «Бипки» из предыдущих
          контрольных работ, но переведена в компонентную архитектуру: каталог, поиск, фильтрация,
          сортировка, страница товара по маршруту, форма заявки и страница 404.
        </p>
        <div className="cluster">
          <Link className="btn btn-primary btn-sm" to="/catalog">
            Открыть каталог
          </Link>
          <Link className="btn btn-outline btn-sm" to="/order">
            Оставить заявку
          </Link>
        </div>
      </div>
    </div>
  );
}
