import { Fragment } from "react";
import { time_period } from "../../data/time_period";

export function TimePeriodSelection({ setSelectedTimePeriod }) {

  return (
    <Fragment>
      {
        time_period.map((time) => (
          <div key={time.id} className="flex justify-between items-center hover:bg-gray-300 hover:rounded p-0.5 text-sm">
            <p className="px-2" onClick={e => setSelectedTimePeriod(time.period)} >
              {time.period}
            </p>
          </div>
        ))
      }
    </Fragment>
  )
}