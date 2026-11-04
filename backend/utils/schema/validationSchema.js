export const transactionValidationSchema = {
  date: {
    isDate: {
      options: {
        format: 'YYYY-MM-DD'
      },
      errorMessage: "Invalid date format"
    }
  },
  amount: {
    notEmpty: {
      errorMessage: "Invalid amount"
    },
    isFloat: {
      options: {
        min: 0,
        max: 9999999
      },
      errorMessage: "Amount should be 0 to 999999"
    }
  },
  description: {
    isString: true,
    notEmpty: true
  },
  type: {
    isString: true
  },
  category: {
    isString: true
  }

}