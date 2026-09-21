function convert_amount(basePriceCents) {
  return (Math.round(basePriceCents) / 100).toFixed(2);
}

export default convert_amount