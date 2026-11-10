import { Fragment, useEffect, useRef, useState } from "react";
import Overview from "../components/Analytics/Overview";
import { Categories } from "../components/Analytics/Categories";

function AnalyticsPage({ transactions }) {

  const [selectedNav, setSelectedNav] = useState(0);

  const analyticsNav = [{
    id: 0,
    name: 'Overview'
  }, {
    id: 1,
    name: 'Categories'
  }, {
    id: 2,
    name: 'Trends'
  }, {
    id: 3,
    name: 'Comparison'
  }, {
    id: 4,
    name: 'Heatmap'
  }]


  return (
    <Fragment>
      <section className="flex flex-1 flex-col p-10 gap-y-8 bg-gray-50 min-h-screen">
        <div className="  flex flex-col gap-y-5 w-full ">
          <div className="">
            <p className="font-bold text-3xl">Analytics & Report</p>
            <p className="text-gray-500">Comprehensive insights into your spending habits.</p>
          </div>

          <header className="p-1 bg-gray-200 rounded-2xl">
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 text-center justify-around">
              {analyticsNav.map((nav) => (
                <p onClick={() => setSelectedNav(nav.id)} key={nav.id}
                  className={`${nav.id === selectedNav ? 'bg-white' : 'bg-gray-200'} p-1 rounded-2xl font-semibold text-sm`} >
                  {nav.name}
                </p>
              ))}
            </div>
          </header>
        </div>
        {selectedNav === 0 && (<Overview transactions={transactions} />)}
        {selectedNav === 1 && (<Categories transactions={transactions} />)}

        {/* <div className="relative min-h-screen space-y-2.5"> */}

        {/* {analyticsNav.map((nav) => {
            return (
              nav.clicked && (
                <div key={nav.id} className="border shadow border-gray-300 rounded-2xl h-1/2">
                  <div className="p-5">
                    <p className="font-semibold">Income vs Expense Trend</p>
                    <p className="text-gray-500">Monthly financial overview</p>
                  </div>
                  <div className="h-[80%]">
                    {nav.component}
                  </div>

                </div>
              )
            )
          })} */}
        {/* </div> */}



      </section>
    </Fragment >
  )
}


export default AnalyticsPage;