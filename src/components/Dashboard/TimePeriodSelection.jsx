import { Fragment } from "react";
import { time_period } from "../../data/time_period";

export function TimePeriodSelection({ setSelectedTimePeriod }) {

  return (
    <div className="absolute left-0 top-10 space-y-1.5 px-0.5 py-2 rounded shadow border-gray-300 border bg-white w-full z-50 ">
      {
        time_period.map((time) => (
          <div key={time.id} className="flex justify-between items-center hover:bg-gray-300 hover:rounded p-0.5 text-sm">
            <p className="px-2" onClick={e => setSelectedTimePeriod(time.period)} >
              {time.period}
            </p>
          </div>
        ))
      }
    </div>
  )
}