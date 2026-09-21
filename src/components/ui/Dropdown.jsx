import { Fragment, useEffect, useState } from "react"

export function Dropdown({ icon, datas, style, id, title, handleOnChangeOnType }) {

  const [isDropdownShown, setIsDropdownShown] = useState(false);
  const [value, setValue] = useState(title);

  const handleDropdownVisibility = () => {
    setIsDropdownShown(prev => !prev)
  }

  useEffect(() => {
    setValue(title);
  }, [datas])


  return (
    <div>

      {datas ?
        <select name={id} id={id} className={`${style} w-full`} onChange={id === 'type' ? e => handleOnChangeOnType(e.target.value) : undefined} >
          {datas.map((data) => {
            const dropdownValues = data.type || data.name;
            return (
              <option key={data.id} value={data.id}>
                {dropdownValues}
              </option>
            )
          })
          }
        </select >
        : <p className={style}>Please select type</p>
      }

    </div >

    // <div className="relative">
    //   <div className={`${style}`} >
    //     <input type="text" name={id} id={id} value={id} className="outline-none hidden" onClick={handleDropdownVisibility} readOnly />
    //     <input type="text" name={id} id={id} value={value} className="outline-none" onClick={handleDropdownVisibility} readOnly />
    //     {icon}
    //   </div>
    //   {
    //     isDropdownShown &&
    //     <div className="absolute right-0 left-0 top-10  border border-gray-200 shadow-lg z-100 ">
    //       {datas.map((data) => {
    //         const dropdownSelection = data.type || data.name;
    //         return (
    //           <div key={data.id} className="flex justify-between items-center  p-0.5 text-sm bg-white">
    //             <p className="px-2 py-1 hover:bg-gray-100 hover:rounded w-full"
    //               onClick={
    //                 () => {
    //                   id === 'type' ? handleOnChangeOnType(data.id) : undefined
    //                   setValue(dropdownSelection);
    //                   handleDropdownVisibility()
    //                 }} >
    //               {dropdownSelection}
    //             </p>
    //           </div>
    //         )

    //       })
    //       }
    //     </div>
    //   }

    // </div >


  )
}