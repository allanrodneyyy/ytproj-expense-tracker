import { Fragment, useEffect, useState } from "react"

export function Dropdown({ icon, datas, style, id, title, handleOnChangeOnType, categoryData }) {

  return (
    <div>
      <select name={id} id={id} className={`${style} w-full`} onChange={id === 'type' ? e => handleOnChangeOnType(e.target.value) : undefined} >
        {id === 'type' ?
          datas.map((data) => (
            <option key={data.id} value={data.id}>
              {data.type}
            </option>
          ))
          : ''
        }
      </select>
      {/* 
        {datas.map((data) => {
          return (
            <option key={data.id} value={data.id}>
              {data.type}
            </option>
          )
        })
        }
      </select > */}
    </div >


  )
}