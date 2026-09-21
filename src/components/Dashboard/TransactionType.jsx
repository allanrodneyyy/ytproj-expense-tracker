import { Fragment } from "react";
import { transaction_type } from "../../data/transaction_type";

export function TransactionType({ setSelectedTransactionType }) {
  return (
    <div className="absolute left-0 top-10 space-y-1.5 px-0.5 py-2 rounded shadow border-gray-300 border bg-white w-full z-50 ">
      {
        transaction_type.map((transaction) => (
          <div key={transaction.id} className="flex justify-between items-center hover:bg-gray-300 hover:rounded p-0.5 text-sm">
            <p className="px-2" onClick={() => setSelectedTransactionType(transaction.type)}>
              {transaction.type}
            </p>
          </div>
        ))
      }
    </div>
  )
}