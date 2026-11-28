export const budgetSchema = {
  budget: {
    isFloat: {
      options: {
        min: 1.00,
        max: 999999.99
      }
    },
    errorMessage: 'Budget should be between 1 - 999999.99',
    notEmpty: {
      errorMessage: 'Budget cannot be empty'
    }
  }
}

export const savingsSchema = {
  savings: {
    isFloat: {
      options: {
        min: 1.00,
        max: 999999.99
      }
    },
    errorMessage: 'Budget should be between 1 - 999999.99',
    notEmpty: {
      errorMessage: 'Budget cannot be empty'
    }
  }
}