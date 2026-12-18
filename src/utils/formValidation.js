const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^\+?[0-9\s()-]{10,18}$/;

export function validateOrderForm(values) {
  const errors = {};

  if (!values.name || values.name.trim().length < 2) {
    errors.name = "Укажите имя, минимум 2 символа.";
  }

  if (!values.email || !EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Укажите корректный e-mail, например user@mail.ru.";
  }

  const digits = (values.phone || "").replace(/\D/g, "");
  if (!values.phone || !PHONE_PATTERN.test(values.phone.trim()) || digits.length < 10) {
    errors.phone = "Укажите телефон в формате +7 900 000-00-00.";
  }

  if (!values.product) {
    errors.product = "Выберите фигурку.";
  }

  if (!values.comment || values.comment.trim().length < 5) {
    errors.comment = "Опишите заявку, минимум 5 символов.";
  }

  if (!values.consent) {
    errors.consent = "Без согласия на обработку данных заявку принять нельзя.";
  }

  return errors;
}

export function hasErrors(errors) {
  return Object.keys(errors).length > 0;
}
