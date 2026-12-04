import { RxHamburgerMenu } from "react-icons/rx";
import { MdOutlineLightMode, MdDarkMode } from "react-icons/md";
import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

export function Nav({ handleOpen }) {
  const { lightMode, setLightMode } = useContext(ThemeContext);

  return (
    <div className="bg-(--bg) text-(--font-color)">
      <header className='flex justify-between 
      border-b border-b-gray-200
      p-5 
      '>
        <div className="flex sm:hidden gap-3">
          <button className="sm:hidden block" onClick={handleOpen}><RxHamburgerMenu /></button>
          <p className="">Expense Tracker</p>
        </div>
        <p className="sm:block hidden font-bold">Expense Tracker</p>
        <div className="flex items-center gap-x-5 relative">
          {!lightMode && <button className="right-12 rounded hover:cursor-pointer absolute p-2"
            onClick={() => setLightMode(prev => !prev)}>
            <MdOutlineLightMode />
          </button>}
          {lightMode && <button className="right-12 rounded hover:bg-gray-100 hover:cursor-pointer absolute p-2"
            onClick={() => setLightMode(prev => !prev)}>
            <MdDarkMode />
          </button>}
          <p className="right-0 px-2 py-1.5 rounded-4xl absolute bg-blue-600 text-white">AR</p>
        </div>

      </header >
    </div>


  )
}