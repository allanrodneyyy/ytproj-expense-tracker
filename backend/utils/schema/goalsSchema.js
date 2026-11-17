export const budgetSchema = {
  budget: {
    isInt: {
      options: {
        min: 0,
        max: 999999
      }
    },
    errorMessage: 'Budget should be between 0 - 999999',
    notEmpty: {
      errorMessage: 'Budget cannot be empty'
    }
  }
}