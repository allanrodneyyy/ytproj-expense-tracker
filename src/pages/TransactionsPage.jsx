import { Fragment, useState } from "react";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";
import { expense_dropdown_data } from "../data/expense_dropdown_data"
import { income_dropdown_data } from "../data/income_dropdown_data";
import { ToastContainer, toast, Flip } from 'react-toastify';
import { Toast } from "../utils/Toast";
import axios from "axios";
import { check_amount } from "../utils/check_amount";
import convert_amount from "../utils/convert_amount";

export function Transactions({ setTransactions, loadTransactions }) {

  //There is bug here every time a users two consecutive transaction
  //the category dropdown data resets to income data.

  const [submitButton, setSubmitButton] = useState(false);
  // const [dropDownData, setDropdownData] = useState([]);
  const [typeId, setTypeId] = useState(1);
  const [dateIsInvalid, setDateIsInvalid] = useState(false);
  const [amountIsInvalid, setAmountIsInvalid] = useState(false);
  const [amount, setAmount] = useState('');
  const toast = new Toast();

  const submitTransaction = async (newTransaction) => {
    try {
      const response = await axios.post('/api/transactions', newTransaction);
      if (response.statusText === 'Created') {
        setTimeout(() => {
          setSubmitButton(false);
          toast.success('Task added successfully.');
          loadTransactions();
        }, 1000)
      }
    } catch (err) {
      setSubmitButton(false);
      toast.error(err.response?.data?.message || 'Unable to save transaction.');
    }
  }

  const handleAmountOnChange = (e) => {
    const amountInCents = check_amount(e.target.value);
    setAmount(convert_amount(amountInCents));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const form = e.target;

    const formData = new FormData(form);
    const newTransaction = Object.fromEntries(formData);

    if (!newTransaction.date) {
      setDateIsInvalid(true);
      return
    }

    if (Number(newTransaction.amount) <= 0 || typeof (newTransaction.amount) === 'String') {
      setAmountIsInvalid(true)
      return
    }
    setSubmitButton(true);
    submitTransaction(newTransaction);
  }

  return (
    <Fragment>
      <div className="flex flex-1 flex-col p-10 gap-y-8 bg-gray-50">
        <div className=" max-w-2xl w-full mx-auto space-y-6  ">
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
                <div className="flex justify-between">
                  <label className="text-sm font-semibold" htmlFor="date">Date</label>
                  <p>*</p>
                </div>

                <input className="px-2 py-1 border border-gray-300 rounded-lg bg-gray-100" type="date" name="date" id="date" onChange={() => setDateIsInvalid(false)} />
                <p className={`text-xs text-red-500 ${dateIsInvalid ? 'block' : 'hidden'}`}>Please enter date</p>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-sm font-semibold" htmlFor="type">Type</label>
                <select className="px-2 py-1 border border-gray-300 rounded-lg bg-gray-100" name="type" id="type" onChange={(e) => setTypeId(e.target.value)} value={typeId}>
                  <option value='1'>Income</option>
                  <option value='2'>Expense</option>
                </select>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-sm font-semibold" htmlFor="category">Category</label>
                <select className="flex justify-between items-center px-2 py-1 border border-gray-300 rounded-lg bg-gray-100" name="category" id="category" >
                  {
                    typeId == 1 ?
                      income_dropdown_data.map((data) => (
                        <option key={data.id} value={data.id}>{data.name}</option>
                      ))
                      :
                      expense_dropdown_data.map((data) => (
                        <option key={data.id} value={data.id}>{data.name}</option>
                      ))
                  }
                </select>
              </div>

              <div className="flex flex-col gap-1">
                <div className="flex justify-between">
                  <label className="text-sm font-semibold" htmlFor="amount">Amount</label>
                  <p>*</p>
                </div>
                <input className="px-2 py-1 border border-gray-300 rounded-lg bg-gray-100 placeholder: text-sm"
                  type="text" name="amount" id="amount" placeholder="0.00"
                  onChange={handleAmountOnChange}
                  value={amount}
                />
                <p className={`text-xs text-red-500 ${amountIsInvalid ? 'block' : 'hidden'}`}>Please enter valid amount</p>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-sm font-semibold" htmlFor="description">Description</label>
                <textarea name="description" id="description" className="resize-none px-2 py-1 border border-gray-300 rounded-lg bg-gray-100 placeholder:text-sm"
                  placeholder="Brief description of the transaction">

                </textarea>
              </div>

            </div>

            <div>
              <button type="submit" className={`flex items-center justify-center gap-2 text-xs sm:text-sm p-2 font-semibold border border-gray-400 w-full rounded-lg ${submitButton ? 'bg-white text-black' : 'bg-black text-white'}`} disabled={submitButton}>
                <IoMdCheckmarkCircleOutline size={22} />
                Save Transaction
              </button>
            </div>

            <ToastContainer
              position="bottom-right"
              autoClose={3000}
              hideProgressBar
              newestOnTop={false}
              closeOnClick={false}
              rtl={false}
              pauseOnFocusLoss
              draggable
              pauseOnHover
              theme="light"
              transition={Flip}
            />

          </form>
        </div>
      </div >
      {/*         
      <div className='flex sm:static relative'>
        <Aside burgerIsOpen={burgerIsOpen} />
        

      </div> */}

    </Fragment >
  );
}