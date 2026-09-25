import { useState } from "react";
import { expense_dropdown_data } from "../../data/expense_dropdown_data"
import { income_dropdown_data } from "../../data/income_dropdown_data";
import { transaction_type } from "../../data/transaction_type"

export function RecentTransactions({ transactions, filters }) {

  console.log(filters);

  return (
    <div className="overflow-auto">
      <table className="w-full">
        <thead className="border border-gray-300">
          <tr>
            <th className="p-2 border-r border-r-gray-300">
              Date
            </th>
            <th className="p-2 border-r border-r-gray-300">
              Type
            </th>
            <th className="p-2 border-r border-r-gray-300">
              Category
            </th>
            <th className="p-2 border-r border-r-gray-300">
              Amount
            </th >
            <th className="p-2 border-r border-r-gray-300">
              Description
            </th>
          </tr>
        </thead>

        <tbody className="border border-gray-300">

          {transactions ?
            transactions.map((transaction) => {

              const transaction_type_text = transaction_type.find(tran => tran.id === Number(transaction.type));

              const { name } = Number(transaction.type) === 1 ?
                income_dropdown_data.find(data => data.id === Number(transaction.category))
                : expense_dropdown_data.find(data => data.id === Number(transaction.category));

              const transactionToReturn =
                <tr key={transaction.id} >
                  <td className="text-center p-2">
                    {transaction.date}
                  </td>
                  <td className="text-center">
                    {transaction_type_text.type}
                  </td>
                  <td className="text-center">
                    {name}
                  </td>
                  <td className="text-right">
                    {transaction.amount}
                  </td>
                  <td className="text-center truncate">
                    {transaction.description}
                  </td>
                </tr>


              if (Number(filters.category) === 0 && Number(transaction.type) === Number(filters.type))
                return transactionToReturn
              else if (Number(filters.category) > 0)
                if ((Number(filters.category) === Number(transaction.category)
                  && Number(filters.type) === Number(transaction.type)))
                  return transactionToReturn

            }) :

            < tr >
              <td colSpan={5} className="text-center p-2" >No recent transaction/s</td>
            </tr>
          }

        </tbody>
      </table>
    </div >
  )
}