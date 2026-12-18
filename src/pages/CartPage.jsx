import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { assetUrl, formatPrice } from "../utils/productUtils.js";
import Breadcrumbs from "../components/Breadcrumbs.jsx";
import StateMessage from "../components/StateMessage.jsx";
import Toast from "../components/Toast.jsx";
import Icon from "../components/Icon.jsx";

export default function CartPage() {
  const {
    items,
    promo,
    subtotal,
    discount,
    total,
    updateQuantity,
    removeItem,
    clearCart,
    applyPromo,
    removePromo
  } = useCart();
  const [code, setCode] = useState("");
  const [promoError, setPromoError] = useState("");
  const [toast, setToast] = useState("");

  const handlePromo = (event) => {
    event.preventDefault();
    const applied = applyPromo(code);
    if (applied) {
      setPromoError("");
      setToast(`Промокод ${code.trim().toUpperCase()} применён.`);
      setCode("");
    } else {
      setPromoError("Такого промокода нет. Попробуйте BIPKA или EMPTY.");
    }
  };

  return (
    <div className="container section">
      <Breadcrumbs items={[{ label: "Главная", to: "/" }, { label: "Корзина" }]} />

      <div className="section-head">
        <h1>Корзина</h1>
        {items.length > 0 && (
          <button className="btn btn-ghost btn-sm" type="button" onClick={clearCart}>
            Очистить корзину
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <StateMessage
          title="Корзина пуста"
          text="Добавьте фигурки из каталога, чтобы собрать заказ."
        >
          <Link className="btn btn-primary btn-sm" to="/catalog">
            Перейти в каталог
          </Link>
        </StateMessage>
      ) : (
        <div className="cart-layout">
          <div className="cart-list">
            {items.map((item) => (
              <div key={item.id} className="cart-row">
                <Link className="cart-thumb" to={`/catalog/${item.id}`}>
                  <img src={assetUrl(item.image)} alt={item.name} />
                </Link>

                <div className="cart-row-info">
                  <Link to={`/catalog/${item.id}`} style={{ fontWeight: 700 }}>
                    {item.name}
                  </Link>
                  <p className="muted" style={{ margin: "0.15rem 0 0", fontSize: "0.85rem" }}>
                    {formatPrice(item.price)} за штуку
                  </p>
                </div>

                <div className="qty">
                  <button
                    type="button"
                    aria-label="Уменьшить количество"
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  >
                    −
                  </button>
                  <span aria-live="polite">{item.quantity}</span>
                  <button
                    type="button"
                    aria-label="Увеличить количество"
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  >
                    +
                  </button>
                </div>

                <div className="cart-row-price cluster" style={{ gap: "0.75rem" }}>
                  <span className="product-price" style={{ fontSize: "1.05rem" }}>
                    {formatPrice(item.price * item.quantity)}
                  </span>
                  <button
                    className="icon-btn"
                    type="button"
                    aria-label={`Удалить ${item.name}`}
                    onClick={() => removeItem(item.id)}
                  >
                    <Icon name="close" size={15} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <aside className="panel cart-summary">
            <h2 style={{ fontSize: "1.1rem" }}>Итог заказа</h2>

            <form onSubmit={handlePromo} className="field" style={{ marginBottom: "0.75rem" }}>
              <label className="field-label" htmlFor="promo">
                Промокод
              </label>
              <div className="cluster" style={{ gap: "0.5rem" }}>
                <input
                  id="promo"
                  className={`input${promoError ? " input-error" : ""}`}
                  type="text"
                  placeholder="BIPKA"
                  value={code}
                  onChange={(event) => setCode(event.target.value)}
                  style={{ flex: 1 }}
                />
                <button className="btn btn-outline btn-sm" type="submit">
                  Применить
                </button>
              </div>
              {promoError && <span className="field-error">{promoError}</span>}
            </form>

            {promo && (
              <p className="cluster" style={{ gap: "0.5rem", fontSize: "0.85rem" }}>
                <span className="badge badge-success">Промокод {promo}</span>
                <button className="btn btn-ghost btn-sm" type="button" onClick={removePromo}>
                  Убрать
                </button>
              </p>
            )}

            <div className="summary-row">
              <span>Товары</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            {discount > 0 && (
              <div className="summary-row">
                <span>Скидка</span>
                <span className="text-success">−{formatPrice(discount)}</span>
              </div>
            )}
            <div className="summary-row total">
              <span>К оплате</span>
              <span>{formatPrice(total)}</span>
            </div>

            <Link className="btn btn-primary btn-block" to="/order" style={{ marginTop: "1rem" }}>
              Оформить заявку
            </Link>
          </aside>
        </div>
      )}

      <Toast message={toast} onClose={() => setToast("")} />
    </div>
  );
}
