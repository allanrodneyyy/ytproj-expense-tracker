import { RxHamburgerMenu } from "react-icons/rx";

export function Nav({ handleOpen }) {

  return (
    <div className="">
      <header className='flex justify-between 
      border-b border-b-gray-200
      p-5 
      '>
        <div className="flex sm:hidden gap-3">
          <button className="sm:hidden block" onClick={handleOpen}><RxHamburgerMenu /></button>
          <p>Expense Tracker</p>
        </div>
        <p className="sm:block hidden">Expense Tracker</p>
        <p>Icon</p>
      </header >
    </div>


  )
}