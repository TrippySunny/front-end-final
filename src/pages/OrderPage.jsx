import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useProducts } from "../hooks/useProducts.js";
import { useCart } from "../context/CartContext.jsx";
import { useLocalStorage } from "../hooks/useLocalStorage.js";
import { validateOrderForm, hasErrors } from "../utils/formValidation.js";
import { formatPrice } from "../utils/productUtils.js";
import FormField from "../components/FormField.jsx";
import Breadcrumbs from "../components/Breadcrumbs.jsx";
import Toast from "../components/Toast.jsx";
import Icon from "../components/Icon.jsx";

const EMPTY_FORM = {
  name: "",
  email: "",
  phone: "",
  product: "",
  comment: "",
  consent: false
};

export default function OrderPage() {
  const { products } = useProducts();
  const { items, subtotal, clearCart } = useCart();
  const [params] = useSearchParams();
  const presetProduct = params.get("product") || "";

  const [values, setValues] = useLocalStorage("bipki.orderDraft", {
    ...EMPTY_FORM,
    product: presetProduct
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [toast, setToast] = useState("");

  useEffect(() => {
    if (!presetProduct) {
      return;
    }
    setValues((current) =>
      current.product === presetProduct ? current : { ...current, product: presetProduct }
    );
  }, [presetProduct, setValues]);

  const updateField = (name, value) => {
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => {
      if (!current[name]) {
        return current;
      }
      const next = { ...current };
      delete next[name];
      return next;
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = validateOrderForm(values);
    setErrors(nextErrors);

    if (hasErrors(nextErrors)) {
      setToast("Заявка не отправлена: проверьте выделенные поля.");
      return;
    }

    setStatus("sending");
    await new Promise((resolve) => {
      setTimeout(resolve, 900);
    });

    const productName = products.find((product) => product.id === values.product);
    setStatus("success");
    setToast(
      `Заявка принята, ${values.name.trim()}. ${
        productName ? `Фигурка «${productName.name}». ` : ""
      }Мы перезвоним.`
    );
    setValues({ ...EMPTY_FORM });
    setErrors({});
    if (items.length > 0) {
      clearCart();
    }
  };

  const productOptions = products.map((product) => ({ id: product.id, name: product.name }));

  return (
    <div className="container section">
      <Breadcrumbs items={[{ label: "Главная", to: "/" }, { label: "Заявка" }]} />

      <div className="section-head">
        <div>
          <h1>Форма заявки</h1>
          <p className="muted" style={{ margin: 0 }}>
            Заполните поля. Форма проверяет данные на стороне браузера и не отправляет их на сервер:
            это учебная имитация.
          </p>
        </div>
      </div>

      <div className="catalog-layout">
        <form className="panel" onSubmit={handleSubmit} noValidate>
          <FormField label="Имя" name="name" required error={errors.name}>
            {(fieldProps) => (
              <input
                {...fieldProps}
                className={`input${errors.name ? " input-error" : ""}`}
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Как к вам обращаться"
                value={values.name}
                onChange={(event) => updateField("name", event.target.value)}
              />
            )}
          </FormField>

          <FormField label="E-mail" name="email" required error={errors.email}>
            {(fieldProps) => (
              <input
                {...fieldProps}
                className={`input${errors.email ? " input-error" : ""}`}
                name="email"
                type="email"
                autoComplete="email"
                placeholder="user@mail.ru"
                value={values.email}
                onChange={(event) => updateField("email", event.target.value)}
              />
            )}
          </FormField>

          <FormField
            label="Телефон"
            name="phone"
            required
            error={errors.phone}
            hint="Формат: +7 900 000-00-00"
          >
            {(fieldProps) => (
              <input
                {...fieldProps}
                className={`input${errors.phone ? " input-error" : ""}`}
                name="phone"
                type="tel"
                autoComplete="tel"
                placeholder="+7 900 000-00-00"
                value={values.phone}
                onChange={(event) => updateField("phone", event.target.value)}
              />
            )}
          </FormField>

          <FormField label="Фигурка" name="product" required error={errors.product}>
            {(fieldProps) => (
              <select
                {...fieldProps}
                className={`select${errors.product ? " input-error" : ""}`}
                name="product"
                value={values.product}
                onChange={(event) => updateField("product", event.target.value)}
              >
                <option value="">Выберите фигурку</option>
                {productOptions.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.name}
                  </option>
                ))}
              </select>
            )}
          </FormField>

          <FormField
            label="Комментарий"
            name="comment"
            required
            error={errors.comment}
            hint="Что вы хотите получить, если сами этого не знаете"
          >
            {(fieldProps) => (
              <textarea
                {...fieldProps}
                className={`textarea${errors.comment ? " input-error" : ""}`}
                name="comment"
                rows={4}
                value={values.comment}
                onChange={(event) => updateField("comment", event.target.value)}
              />
            )}
          </FormField>

          <div className="field">
            <label className="checkbox" htmlFor="consent">
              <input
                id="consent"
                name="consent"
                type="checkbox"
                checked={values.consent}
                onChange={(event) => updateField("consent", event.target.checked)}
              />
              <span>Согласен на обработку данных. Сами данные тоже ничего не объясняют.</span>
            </label>
            {errors.consent && (
              <span className="field-error" role="alert">
                {errors.consent}
              </span>
            )}
          </div>

          <div className="cluster">
            <button className="btn btn-primary" type="submit" disabled={status === "sending"}>
              {status === "sending" ? "Отправляем…" : "Отправить заявку"}
            </button>
            <button
              className="btn btn-ghost"
              type="button"
              onClick={() => {
                setValues({ ...EMPTY_FORM });
                setErrors({});
                setStatus("idle");
              }}
            >
              Очистить
            </button>
          </div>

          {status === "success" && (
            <div className="alert alert-success" style={{ marginTop: "1.25rem" }} role="status">
              <span className="text-success" style={{ marginTop: "0.15rem" }}>
                <Icon name="star" size={18} />
              </span>
              <span>
                Заявка подготовлена и принята. Черновик формы очищен. Сервера у магазина нет, письмо
                никуда не уходит.
              </span>
            </div>
          )}
        </form>

        <aside className="filter-panel">
          <p className="filter-title">Что дальше</p>
          <div className="stack" style={{ gap: "0.75rem" }}>
            <p className="muted" style={{ margin: 0, fontSize: "0.85rem" }}>
              Заявка не создаёт заказ автоматически. Мы проверяем поля и показываем, что данные
              корректны.
            </p>
            {items.length > 0 ? (
              <>
                <p className="filter-title" style={{ margin: 0 }}>
                  В корзине
                </p>
                {items.map((item) => (
                  <div key={item.id} className="summary-row">
                    <span>
                      {item.name} × {item.quantity}
                    </span>
                    <span>{formatPrice(item.price * item.quantity)}</span>
                  </div>
                ))}
                <div className="summary-row total">
                  <span>Итого</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <p className="muted" style={{ margin: 0, fontSize: "0.8rem" }}>
                  После отправки заявки корзина будет очищена.
                </p>
              </>
            ) : (
              <p className="muted" style={{ margin: 0, fontSize: "0.85rem" }}>
                Корзина пуста.{" "}
                <Link className="text-primary" to="/catalog">
                  Выбрать фигурку
                </Link>
              </p>
            )}
          </div>
        </aside>
      </div>

      <Toast message={toast} onClose={() => setToast("")} />
    </div>
  );
}
