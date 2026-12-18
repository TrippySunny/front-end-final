import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useProducts } from "../hooks/useProducts.js";
import { assetUrl, getFeaturedProducts, formatPrice } from "../utils/productUtils.js";
import ProductList from "../components/ProductList.jsx";
import SkeletonGrid from "../components/SkeletonGrid.jsx";
import StateMessage from "../components/StateMessage.jsx";
import Icon from "../components/Icon.jsx";
import { CATEGORIES } from "../data/categories.js";

const ADVANTAGES = [
  {
    title: "Честный ноль",
    text: "В описании нет выдуманной пользы. Если фигурка бессмысленна, она ближе к оригиналу."
  },
  {
    title: "Своя геометрия",
    text: "Каждая модель собрана из рёбер, пустот и замкнутых контуров. Двух одинаковых попыток нет."
  },
  {
    title: "Живая заявка",
    text: "Заказ не уходит в пустоту. Форма проверяет поля и оставляет сообщение, что заявка принята."
  }
];

const FAQ = [
  {
    question: "Что такое бипка?",
    answer:
      "Объект без тела. Его нельзя потрогать, взвесить и положить в коробку. Если определение стало понятным, оно уже не про бипку."
  },
  {
    question: "Почему фигурки разные, если оригинала нет?",
    answer:
      "Потому что каждый ошибся по-своему. Каталог — это набор несовпавших догадок, а не линейка одного товара."
  },
  {
    question: "Это можно поставить на полку?",
    answer:
      "Да. Полка выдержит фигурку. Объяснение к ней не прилагается и в доставку не входит."
  }
];

export default function HomePage() {
  const { products, loading, error, reload } = useProducts();
  const [slide, setSlide] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);

  const featured = getFeaturedProducts(products, 3);

  useEffect(() => {
    if (featured.length < 2) {
      return undefined;
    }
    const timer = setInterval(() => {
      setSlide((current) => (current + 1) % featured.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [featured.length]);

  const activeSlide = featured[slide] || null;

  return (
    <>
      <section className="container hero">
        <div>
          <p className="hero-eyebrow">Интернет-магазин фигурок</p>
          <h1>Объект, которого нет</h1>
          <p className="hero-lead">
            Бипка неосязаема и не существует. Никто не знает, что это. Мы продаём сложные
            геометрические модели попыток её представить: текстура есть, смысл не прилагается.
          </p>
          <div className="cluster">
            <Link className="btn btn-primary btn-lg" to="/catalog">
              Смотреть витрину
            </Link>
            <Link className="btn btn-outline btn-lg" to="/about">
              Что такое бипка
            </Link>
          </div>
        </div>

        <div className="hero-stage">
          {activeSlide ? (
            <>
              <img src={assetUrl(activeSlide.image)} alt={activeSlide.name} />
              <div className="cluster" style={{ justifyContent: "space-between", marginTop: "1rem" }}>
                <div>
                  <p style={{ fontWeight: 700, margin: 0 }}>{activeSlide.name}</p>
                  <p className="muted" style={{ margin: 0, fontSize: "0.85rem" }}>
                    {formatPrice(activeSlide.price)}
                  </p>
                </div>
                <Link className="btn btn-outline btn-sm" to={`/catalog/${activeSlide.id}`}>
                  Открыть
                </Link>
              </div>
              <div className="hero-dots">
                {featured.map((item, index) => (
                  <button
                    key={item.id}
                    className={`hero-dot${index === slide ? " active" : ""}`}
                    type="button"
                    aria-label={`Слайд ${index + 1}: ${item.name}`}
                    onClick={() => setSlide(index)}
                  />
                ))}
              </div>
            </>
          ) : (
            <div className="skeleton" style={{ aspectRatio: "4 / 3" }} />
          )}
        </div>
      </section>

      <section className="container section">
        <div className="alert alert-success" role="status">
          <span className="text-success" style={{ marginTop: "0.15rem" }}>
            <Icon name="star" size={18} />
          </span>
          <span>
            Бипка не опознана. Для этого магазина это нормальное состояние, а не ошибка каталога.
          </span>
        </div>

        <div className="grid grid-3" style={{ marginTop: "1.5rem" }}>
          {ADVANTAGES.map((item) => (
            <article key={item.title} className="panel">
              <h2 className="h4" style={{ fontSize: "1.1rem" }}>
                {item.title}
              </h2>
              <p className="muted" style={{ margin: 0 }}>
                {item.text}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="container section">
        <div className="section-head">
          <h2>Категории попыток</h2>
          <Link className="btn btn-outline btn-sm" to="/catalog">
            Весь каталог
          </Link>
        </div>
        <div className="grid grid-3">
          {CATEGORIES.map((category) => (
            <Link key={category.id} className="panel" to={`/category/${category.id}`}>
              <h3 style={{ fontSize: "1.1rem" }}>{category.title}</h3>
              <p className="muted" style={{ margin: 0, fontSize: "0.9rem" }}>
                {category.description}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section className="container section">
        <div className="section-head">
          <h2>Популярные попытки</h2>
          <Link className="btn btn-outline btn-sm" to="/catalog">
            Смотреть все
          </Link>
        </div>

        {loading && <SkeletonGrid count={3} />}

        {!loading && error && (
          <StateMessage
            tone="error"
            title="Каталог не загрузился"
            text={error}
          >
            <button className="btn btn-primary btn-sm" type="button" onClick={reload}>
              Повторить загрузку
            </button>
          </StateMessage>
        )}

        {!loading && !error && <ProductList products={featured} emptyTitle="Витрина пуста" />}
      </section>

      <section className="container section">
        <div className="section-head">
          <h2>Вопросы, на которые нет ответа</h2>
          <p className="muted" style={{ margin: 0 }}>
            Магазин отвечает только на то, что можно проверить на полке.
          </p>
        </div>
        <div>
          {FAQ.map((item, index) => {
            const open = openFaq === index;
            return (
              <div key={item.question} className="accordion-item">
                <button
                  className="accordion-trigger"
                  type="button"
                  aria-expanded={open}
                  onClick={() => setOpenFaq(open ? -1 : index)}
                >
                  <span>{item.question}</span>
                  <span aria-hidden="true">{open ? "−" : "+"}</span>
                </button>
                {open && <div className="accordion-body">{item.answer}</div>}
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
