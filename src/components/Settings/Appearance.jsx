import { useContext } from 'react';
import './Appearance.css'
import { ThemeContext } from '../../context/ThemeContext';

function Appearance() {
  const { lightMode, setLightMode } = useContext(ThemeContext);

  return (
    <section className="border border-gray-200 w-full flex flex-col bg-white p-5 rounded-2xl gap-5">
      <div>
        <p className="font-semibold">Theme Preferences</p>
        <p className="text-gray-500">
          Customize the look and feel of your app
        </p>
      </div>
      <div className="text-sm flex flex-center items-center justify-between">
        <div>
          <p className="font-semibold">Dark Mode</p>
          <p className="text-gray-500">
            Switch between light and dark themes
          </p>
        </div>
        <label class="switch">
          <input type="checkbox" checked={lightMode} onChange={(e) => setLightMode(e.target.checked)} />
          <span class="slider"></span>
        </label>
      </div>
      <div className='border border-gray-200'></div>

      <div className='space-y-2'>
        <p className='font-semibold text-sm'>Theme Preview</p>
        <div className='grid grid-cols-1 sm:grid-cols-2 gap-x-5'>

          <div className={`border rounded text-center py-2 
            ${!lightMode ? 'border-blue-400 bg-blue-100 border-2' : 'border-gray-200 bg-white'}`}
            onClick={() => setLightMode(false)}
          >
            <div className={`mx-2.5 my-2 flex flex-col gap-2 p-3
               border-gray-200 border shadow rounded bg-white`}>
              <div className='border-5 rounded border-gray-200 w-3/4'></div>
              <div className='border-5 rounded border-gray-200 w-1/2'></div>
              <div className='border-5 rounded border-gray-200 w-3/4'></div>
            </div>
            <p className='font-semibold'>Light</p>
          </div>

          <div className={`border rounded text-center py-2 
            ${lightMode ? 'border-blue-400 bg-blue-100 border-2' : 'border-gray-200 bg-white'}`}
            onClick={() => setLightMode(true)}
          >
            <div className='mx-2.5 my-2 flex flex-col gap-2 p-3 bg-gray-800 border-gray-200 border shadow rounded'>
              <div className='border-5 rounded border-slate-600 w-3/4'></div>
              <div className='border-5 rounded border-slate-600 w-1/2'></div>
              <div className='border-5 rounded border-slate-600 w-3/4'></div>
            </div>
            <p className='font-semibold'>Dark</p>
          </div>

        </div>

      </div>
    </section>
  )
}


export default Appearance;