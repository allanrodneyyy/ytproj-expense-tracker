import { Fragment, useContext, useState } from "react";
import Appearance from "../components/Settings/Appearance";
import { ThemeContext } from "../context/ThemeContext";

function SettingsPage() {

  const { lightMode, setLightMode } = useContext(ThemeContext);

  const [menuId, setMenuId] = useState(0);

  const menus = [{
    id: 0,
    title: 'Appearance'
  }, {
    id: 1,
    title: 'Data'
  }];


  return (
    <Fragment>
      <section className="flex flex-1 flex-col p-10 bg-gray-50 ">
        <div className="max-w-3xl w-full mx-auto space-y-6">
          <header className="">
            <p className="font-bold text-3xl">Settings</p>
            <p className="text-gray-500">Manage your apps appearance and data</p>
          </header>

          <div className="grid grid-cols-2 p-1 bg-gray-200 rounded-2xl text-center">
            {menus.map((menu) => {
              return (
                <div key={menu.id} id={menu.id} onClick={() => setMenuId(menu.id)}
                  className={`hover:cursor-pointer ${Number(menu.id) === Number(menuId) ? 'bg-white' : 'bg-gray-200'}
                  p-1 rounded-2xl font-semibold text-sm`}>
                  <p className="font-semibold">{menu.title}</p>
                </div>
              )
            })}
          </div>


          {menuId === 0 && <Appearance setLightMode={setLightMode} lightMode={lightMode} />}

        </div>
      </section>
    </Fragment>
  )
}


export default SettingsPage;