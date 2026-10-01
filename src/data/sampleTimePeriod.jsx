import dayjs from "dayjs";


export function sampleTimePeriod(month) {

  const months = [{
    id: 0,
    period: `${'January ' + dayjs().year()}`
  }, {
    id: 1,
    period: `${'February ' + dayjs().year()}`
  }, {
    id: 2,
    period: `${'March ' + dayjs().year()}`
  }, {
    id: 3,
    period: `${'April ' + dayjs().year()}`
  }, {
    id: 4,
    period: `${'May ' + dayjs().year()}`
  }, {
    id: 5,
    period: `${'June ' + dayjs().year()}`
  }, {
    id: 6,
    period: `${'July ' + dayjs().year()}`
  }, {
    id: 7,
    period: `${'August ' + dayjs().year()}`
  }, {
    id: 8,
    period: `${'September ' + dayjs().year()}`
  }, {
    id: 9,
    period: `${'October ' + dayjs().year()}`
  }, {
    id: 10,
    period: `${'November ' + dayjs().year()}`
  }, {
    id: 11,
    period: `${'December ' + dayjs().year()}`
  }];

  return months[month]

}