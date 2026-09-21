import { MdKeyboardArrowDown } from "react-icons/md"
import { TimePeriodSelection } from "./TimePeriodSelection"
import { CategorySelection } from "./CategorySelection"
import { TransactionType } from "./TransactionType"
import { useState } from "react"

export function FilterSelection() {


  const [selectedCategory, setSelectedCategory] = useState('All categories');
  const [selectedTimePeriod, setSelectedTimePeriod] = useState('All Time');
  const [selectedTransactionType, setSelectedTransactionType] = useState('All Types');
  const [isTimePeriodSelectorOpen, setIsTimePeriodSelectorOpen] = useState(false);
  const [isCategorySelectorOpen, setIsCategorySelectorOpen] = useState(false);
  const [isTransactionSelectorOpen, setIsTransactionSelectorOpen] = useState(false);


  return (
    <div className="flex flex-col gap-y-5 p-5 
        border-gray-300 border rounded-xl shadow-sm bg-white ">
      <p className="font-semibold">Filters</p>
      <div className="grid sm:grid-cols-2 grid-cols-1 md:grid-cols-3 gap-3">
        <div>
          <p className="text-sm font-semibold">Time Period</p>
          <div className="relative  
              flex justify-between items-center
              border-gray-200  w-full bg-gray-100 px-1 py-1.5 rounded-md" onClick={() => setIsTimePeriodSelectorOpen(prev => !prev)} >
            <p className="px-2 text-sm">
              {selectedTimePeriod}
            </p>
            {
              isTimePeriodSelectorOpen &&
              <button className="px-2"  >
                <MdKeyboardArrowDown size={20} color="lightgray" />
                <div className="absolute left-0 top-10 space-y-1.5 px-0.5 py-2 rounded shadow border-gray-300 border bg-white w-full z-50 ">
                  <TimePeriodSelection setSelectedTimePeriod={setSelectedTimePeriod} />
                </div>
              </button>
            }

          </div>
        </div>

        <div>
          <p className="text-sm font-semibold">Category</p>
          <div className="relative  
              flex justify-between items-center
              border-gray-200  w-full bg-gray-100 px-1 py-1.5 rounded-md" onClick={() => setIsCategorySelectorOpen(prev => !prev)} >
            <p className="px-2 text-sm">
              {selectedCategory}
            </p>
            {
              isCategorySelectorOpen &&
              <button className="px-2"  >
                <MdKeyboardArrowDown size={20} color="lightgray" />
                <div className="absolute left-0 top-10 space-y-1.5 px-0.5 py-2 rounded shadow border-gray-300 border bg-white w-full z-50 ">
                  <CategorySelection setSelectedCategory={setSelectedCategory} />
                </div>
              </button>
            }

          </div>
        </div>

        <div>
          <p className="text-sm font-semibold">Transaction Type</p>
          <div className="relative  
              flex justify-between items-center
              border-gray-200  w-full bg-gray-100 px-1 py-1.5 rounded-md" onClick={() => setIsTransactionSelectorOpen(prev => !prev)}>
            {/* <input type="text" name="" id="" value={selectedCategory} disabled /> */}
            <p className="px-2 text-sm">
              {selectedTransactionType}
            </p>
            {
              isTransactionSelectorOpen &&
              <button className="px-2"  >
                <MdKeyboardArrowDown size={20} color="lightgray" />
                <div className="absolute left-0 top-10 space-y-1.5 px-0.5 py-2 rounded shadow border-gray-300 border bg-white w-full z-50">
                  <TransactionType setSelectedTransactionType={setSelectedTransactionType} />
                </div>
              </button>
            }
          </div>
        </div>
      </div>
    </div>
  )
}