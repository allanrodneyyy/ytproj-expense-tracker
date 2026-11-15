export const budgetSchema = {
  budget: {
    isInt: {
      min: 0,
      max: 999999
    },
    errorMessage: 'Budget should be between 0 - 999999'
  }
}