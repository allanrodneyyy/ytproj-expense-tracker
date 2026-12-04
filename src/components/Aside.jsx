import { Link, useNavigate } from "react-router";
import { nav } from "../utils/nav";
import { Fragment, useState } from "react";

export function Aside({ burgerIsOpen, setBurgerIsOpen, setNavigationId, navigationId }) {

  const navigate = useNavigate();

  const handleNavigate = (link, id) => {
    navigate(link);
    setNavigationId(id);
    localStorage.setItem('navigationId', JSON.stringify(id));
    setBurgerIsOpen(prev => !prev);
  }


  return (
    <Fragment>
      <aside className='bg-(--bg) text-(--font-color) hidden flex-col px-5 py-5 min-h-screen border-r-gray-300 border-r sm:flex'>
        {nav.map((item) => (
          <a key={item.id} className={`flex gap-2 py-2 px-5 mb-4 items-center cursor-pointer hover:bg-gray-100 rounded-md
          ${Number(navigationId) === Number(item.id) ? 'bg-blue-50 text-blue-600 rounded-md' : 'bg-white'}`}
            onClick={() => handleNavigate(item.link, item.id)}>
            <p>{item.icon}</p>
            <p>{item.name}</p>
          </a>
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
          {nav.map((item) => (
            <a key={item.id} className={`flex gap-2 py-2 px-5 mb-4 items-center cursor-pointer hover:bg-gray-100 rounded-md
          ${Number(navigationId) === Number(item.id) ? 'bg-blue-50 text-blue-600 rounded-md' : 'bg-white'}`}
              onClick={() => handleNavigate(item.link, item.id)}>
              <p>{item.icon}</p>
              <p>{item.name}</p>
            </a>
          ))}

        </aside>
      }


    </Fragment>

  )
}