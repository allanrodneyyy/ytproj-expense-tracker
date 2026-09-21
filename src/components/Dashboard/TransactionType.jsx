import { Fragment } from "react";
import { transaction_type } from "../../data/transaction_type";

export function TransactionType({ setSelectedTransactionType }) {

  const handleSelectedTransactionType = (name) => {
    setSelectedTransactionType(name);
  }

  return (
    <Fragment>
      {
        transaction_type.map((transaction) => (
          <div key={transaction.id} className="flex justify-between items-center hover:bg-gray-300 hover:rounded p-0.5 text-sm">
            <p className="px-2" onClick={(e) => handleSelectedTransactionType(transaction.type)}>
              {transaction.type}
            </p>
          </div>
        ))
      }
    </Fragment>
  )
}