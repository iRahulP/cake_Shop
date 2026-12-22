import { useId, useState } from 'react';

const BakeItemForm = ({ onAddToCart }) => {
  const [amount, setAmount] = useState('1');
  const [error, setError] = useState('');
  const inputId = useId();

  const submitHandler = (event) => {
    event.preventDefault();
    const enteredAmount = Number(amount);

    if (!Number.isInteger(enteredAmount) || enteredAmount < 1 || enteredAmount > 5) {
      setError('Choose a quantity between 1 and 5.');
      return;
    }

    onAddToCart(enteredAmount);
    setError('');
  };

  return (
    <form className="product-card__form" noValidate onSubmit={submitHandler}>
      <label className="visually-hidden" htmlFor={inputId}>Quantity</label>
      <input
        id={inputId}
        aria-label="Quantity"
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${inputId}-error` : undefined}
        type="number"
        min="1"
        max="5"
        step="1"
        value={amount}
        onChange={(event) => {
          setAmount(event.target.value);
          setError('');
        }}
      />
      <button className="button button--small" type="submit">Add to bag</button>
      {error && <p className="form-error" id={`${inputId}-error`} role="alert">{error}</p>}
    </form>
  );
};

export default BakeItemForm;
