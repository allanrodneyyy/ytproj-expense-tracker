import { Link, useNavigate } from "react-router";
import { nav } from "../utils/nav";
import { Fragment } from "react";

export function Aside({ burgerIsOpen, setBurgerIsOpen }) {

  const navigate = useNavigate();

  const handleNavigate = (link) => {
    navigate(link);
    setBurgerIsOpen(prev => !prev);
  }

  return (
    <Fragment>
      <aside className="hidden flex-col px-5 py-5 min-h-screen border-r-gray-300 border-r sm:flex">
        {nav.map((item) => (
          <div key={item.id} className='flex gap-2 py-0.5 px-5 mb-4 items-center'>
            <Link to={item.link}>{item.icon}</Link>
            <Link to={item.link}>{item.name}</Link>
          </div>
        ))}
      </aside>

      {burgerIsOpen &&
        <aside className="absolute 
        sm:hidden flex flex-col 
        px-5 py-5 
        min-h-screen 
        border-r-gray-300 border-r 
        z-30 bg-white w-[70%] 
        ">
          {nav.map((item) => {
            return (
              <div key={item.id} className='flex gap-2 py-0.5 px-5 mb-4 items-center'>
                <a onClick={() => handleNavigate(item.link)}>{item.icon}</a>
                <a onClick={() => handleNavigate(item.link)}>{item.name}</a>
              </div>
            )
          })}

        </aside>
      }


    </Fragment>

  )
}