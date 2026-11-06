const check_transaction = (err, req, res, next) => {
  const transactions = JSON.parse(localStorage.getItem('transactions')) || [];

  next();
}

export default check_transaction;