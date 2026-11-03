export const transactionValidationSchema = {
  title: {
    isString: {
      errorMessage: "Title should be string!"
    },
    notEmpty: {
      errorMessage: "Title cannot be empty"
    },
    isLength: {
      options: {
        min: 1,
        max: 32
      },
      errorMessage: "Title length should be 1 to 32"
    }
  },
  date: {
    isDate: {
      options: {
        format: 'DD/MM/YYYY'
      },
      errorMessage: "Please enter a valid date"
    }
  }
}