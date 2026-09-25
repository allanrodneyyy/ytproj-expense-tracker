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
      <section className="flex flex-1 flex-col p-10 gap-y-8 bg-gray-50">
        <div className="  flex flex-col gap-y-5 w-full ">
          <div className="">
            <p className="font-bold text-3xl">Analyics & Report</p>
            <p className="text-gray-500">Comprehensive insights into your spending habits.</p>
          </div>

          <header className="border bg-gray-400">
            <div className="flex flex-wrap justify-around">
              {analyticsNav.map((nav, index) => (
                <p onClick={() => handleStyleOnClick(nav.id)} key={nav.id} className={`${nav.clicked ? 'bg-black' : 'bg-white'}`} >
                  {nav.name}
                </p>
              ))}
            </div>
          </header>

        </div>

      </section>
    </Fragment>
  )
}


export default AnalyticsPage;