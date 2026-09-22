import { Fragment, useState } from "react";
import { Aside } from "../components/Aside";
import { Nav } from "../components/Nav";
import { Dropdown } from "../components/ui/Dropdown";
import { MdKeyboardArrowDown } from "react-icons/md";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";
import { transaction_type } from "../data/transaction_type";
import { expense_dropdown_data } from "../data/expense_dropdown_data"
import { income_dropdown_data } from "../data/income_dropdown_data";

export function Transactions({ burgerIsOpen, handleOpen, setTransactions }) {

  const [numberOnly, setNumberOnly] = useState(0);
  const [type, setType] = useState(1);
  const [dropDownData, setDropdownData] = useState(null);

  const handleNumbers = (e) => {
    const basePriceCents = e.target.value;
    setNumberOnly(basePriceCents);
  }

  const handleOnChangeOnType = (optionId) => {
    const id = Number(optionId);
    if (Number(id) === 1)
      setDropdownData(income_dropdown_data);
    else
      setDropdownData(expense_dropdown_data);

  }

  function handleSubmit(e) {
    e.preventDefault();
    const form = e.target;

    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    setTransactions(prev => {
      console.log(prev);
      if (prev)
        return [...prev, data]
      else
        return [data];
    });
  }



  return (
    <Fragment>
      {/* <Nav handleOpen={handleOpen} />
      <div className='flex sm:static relative'>
        <Aside burgerIsOpen={burgerIsOpen} />

      </div> */}

      <Nav handleOpen={handleOpen} />
      <div className='flex sm:static relative'>
        <Aside burgerIsOpen={burgerIsOpen} />
        <div className="flex flex-1 flex-col p-10 gap-y-8 bg-gray-50">
          <div className=" max-w-2xl w-full mx-auto space-y-6 ">
            <header className="">
              <p className="font-bold text-3xl">Add Transaction</p>
              <p className="text-gray-500">Record your income or expense.</p>
            </header>
            <form className="border rounded-2xl border-gray-300 p-5 bg-white space-y-5"
              onSubmit={handleSubmit}
            >
              <div className="mb-3">
                <p className="font-semibold">Transaction details</p>
                <p className="text-gray-500">Enter the information for your new transaction.</p>
              </div>

              <div className="grid grid-cols-1 gap-2">
                <div className="flex flex-col gap-1">
                  <label className="text-sm font-semibold" htmlFor="date">Date</label>
                  <input className="px-2 py-1 border border-gray-300 rounded-lg bg-gray-100" type="date" name="date" id="date" />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-sm font-semibold" htmlFor="type">Type</label>
                  <Dropdown icon={<MdKeyboardArrowDown />}
                    datas={transaction_type}
                    handleOnChangeOnType={handleOnChangeOnType}
                    type={type}
                    style={"flex justify-between items-center px-2 py-1 border border-gray-300 rounded-lg bg-gray-100"}
                    id={"type"} title={"Type"}
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-sm font-semibold" htmlFor="category">Category</label>
                  <Dropdown icon={<MdKeyboardArrowDown />}
                    datas={dropDownData ? dropDownData : income_dropdown_data}
                    style={" flex justify-between items-center px-2 py-1 border border-gray-300 rounded-lg bg-gray-100"}
                    id={"category"} title={"Select Category"}
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-sm font-semibold" htmlFor="amount">Amount</label>
                  <input className="px-2 py-1 border border-gray-300 rounded-lg bg-gray-100"
                    type="number" name="amount" id="amount" inputMode="decimal"
                    value={numberOnly}
                    onChange={handleNumbers}
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-sm font-semibold" htmlFor="description">Description</label>
                  <textarea name="description" id="description" className="resize-none px-2 py-1 border border-gray-300 rounded-lg bg-gray-100">

                  </textarea>
                </div>

              </div>

              <div>
                <button type="submit" className="flex items-center justify-center gap-2 text-xs sm:text-sm p-2 font-semibold border border-gray-400 bg-black text-white w-full rounded-lg">
                  <IoMdCheckmarkCircleOutline size={22} />
                  Save Transaction
                </button>
              </div>

            </form>
          </div>
        </div>

      </div>

    </Fragment>
  );
}