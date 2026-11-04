import { useState } from "react";
import { expense_dropdown_data } from "../../data/expense_dropdown_data"
import { income_dropdown_data } from "../../data/income_dropdown_data";
import { transaction_type } from "../../data/transaction_type"
import dayjs from "dayjs";
import { Paginate_Recent } from "./Recent Transactions/Paginate_Recent";


export function RecentTransactions({ transactions, filters }) {

  // const FILTER_START_DATE = dayjs().month(Number(filters.time)).startOf('month').format('YYYY-MM-DD');
  // const FILTER_END_DATE = dayjs().month(Number(filters.time)).endOf('month').format('YYYY-MM-DD');

  // const FILTER_TRANSACTION = transactions && (
  //   transactions.filter((tran) => {
  //     //This is when the category is all categories but with type and date.
  //     if (Number(filters.category) === 0)
  //       return (FILTER_START_DATE < tran.date && FILTER_END_DATE > tran.date) && (Number(tran.type) === Number(filters.type));

  //     //For filtering type
  //     const TYPE_FILTER = (FILTER_START_DATE < tran.date && FILTER_END_DATE > tran.date) && (Number(tran.type) === Number(filters.type));
  //     //For filtering category
  //     const CATEGORY_FILTER = (FILTER_START_DATE < tran.date && FILTER_END_DATE > tran.date) && (Number(tran.category) === Number(filters.category));

  //     return TYPE_FILTER && CATEGORY_FILTER
  //   })
  // );

  const FILTER_TRANSACTION = []


  return (
    <div className="overflow-x-auto">
      <table className="sm:w-full">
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

          {FILTER_TRANSACTION?.length > 0 ?
            FILTER_TRANSACTION.map((transaction) => {

              const transaction_type_text = transaction_type.find(tran => tran.id === Number(transaction.type));

              const { name } = Number(transaction.type) === 1 ?
                income_dropdown_data.find(data => data.id === Number(transaction.category))
                : expense_dropdown_data.find(data => data.id === Number(transaction.category));

              return (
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
              )

            }) :

            < tr >
              <td colSpan={5} className="text-center p-2" >No recent transaction/s</td>
            </tr>
          }

        </tbody>
      </table>

      {/* <Paginate_Recent transactions={transactions} /> */}

    </div >
  )
}