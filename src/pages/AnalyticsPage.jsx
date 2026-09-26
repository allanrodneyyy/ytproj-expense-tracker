import { Fragment, useRef, useState } from "react";

function AnalyticsPage() {

  const [analyticsNav, setAnalyticsNav] =
    useState([{
      id: 0,
      name: 'Overview',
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
    }]);

  // const analyticsNav = [{
  //   id: 0,
  //   name: 'Overview',
  // }, {
  //   id: 1,
  //   name: 'Categories'
  // }, {
  //   id: 2,
  //   name: 'Trends'
  // }, {
  //   id: 3,
  //   name: 'Comparison'
  // }, {
  //   id: 4,
  //   name: 'Heatmap'
  // }]

  const handleStyleOnClick = (id) => {
    setAnalyticsNav((prev) =>
      prev.map(data => {
        if (Number(data.id) === Number(id))
          return ({ ...data, clicked: true });
        else
          return ({ ...data, clicked: false });
      })
    );
  }

  console.log(analyticsNav);


  return (
    <Fragment>
      <section className="flex flex-1 flex-col p-10 gap-y-8 bg-gray-50 min-h-screen border">
        <div className="  flex flex-col gap-y-5 w-full ">
          <div className="">
            <p className="font-bold text-3xl">Analyics & Report</p>
            <p className="text-gray-500">Comprehensive insights into your spending habits.</p>
          </div>

          <header className="p-1 bg-gray-200 rounded-2xl">
            <div className="grid grid-cols-3 sm:grid-cols-5 text-center justify-around">
              {analyticsNav.map((nav, index) => (
                <p onClick={() => handleStyleOnClick(nav.id)} key={nav.id}
                  className={`${nav.clicked ? 'bg-white' : 'bg-gray-200'} p-1 rounded-2xl font-semibold text-sm`} >
                  {nav.name}
                </p>
              ))}
            </div>
          </header>
        </div>

        <div className="h-1/2 border">
          <p>Container 1</p>
        </div>

        <div className="h-1/2 border">
          <p>Container 2</p>
        </div>

      </section>
    </Fragment>
  )
}


export default AnalyticsPage;