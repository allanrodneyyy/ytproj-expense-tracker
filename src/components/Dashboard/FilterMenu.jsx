import { MdKeyboardArrowDown } from "react-icons/md"
import { TimePeriodSelection } from "./TimePeriodSelection"
import { CategorySelection } from "./CategorySelection"
import { TransactionType } from "./TransactionType"
import { useState } from "react"
import { time_period } from "../../data/time_period"
import { categories } from "../../data/categories"
import { transaction_type } from "../../data/transaction_type"

export function FilterMenu() {

  const filters = [{
    id: 1,
    name: 'Time Period'
  }, {
    id: 2,
    name: 'Category'
  }, {
    id: 3,
    name: 'Transaction Type'
  }]

  return (
    <div className="flex flex-col gap-y-5 p-5 
        border-gray-300 border rounded-xl shadow-sm bg-white ">
      <p className="font-semibold">Filters</p>
      <div className="grid sm:grid-cols-2 grid-cols-1 md:grid-cols-3 gap-3">
        {filters.map((filter) => {

          const filteredData = filter.id === 1 ? time_period : (filter.id === 2 ? categories : transaction_type)

          return (
            < div className="flex flex-col" >
              <label className="text-sm font-semibold" htmlFor={filter.name}>{filter.name}</label>
              <select className="flex justify-between items-center
              border-gray-200  w-full bg-gray-100 px-1 py-1.5 rounded-md text-sm" key={filter.id} name={filter.name} id={filter.id}>
                {
                  filteredData.map((data) => {
                    const dropdownValues = data.name || data.period || data.type;
                    return (
                      <option value={data.id} > {dropdownValues}</option>
                    )
                  })}
              </select>
            </div>
          )

        })}

      </div>
    </div >
  )
}