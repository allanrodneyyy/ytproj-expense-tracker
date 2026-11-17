export function check_amount(amount) {
  const regex = /^[1-9]+(\.[1-9]*)?$/;
  const isValidNumber = regex.test(amount);

  return isValidNumber
}