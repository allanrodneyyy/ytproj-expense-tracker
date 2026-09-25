import { RxDashboard } from "react-icons/rx";
import { GoPlus } from "react-icons/go";
import { IoPieChartOutline } from "react-icons/io5";
import { FiTarget } from "react-icons/fi";
import { IoSettingsOutline } from "react-icons/io5";

export const nav = [{
  id: 0,
  name: 'Dashboard',
  icon: <RxDashboard />,
  link: '/',
}, {
  id: 1,
  name: 'Add Transaction',
  icon: <GoPlus />,
  link: '/transactions'

}, {
  id: 3,
  name: 'Analytics',
  icon: <IoPieChartOutline />,
  link: '/analytics'
}, {
  id: 4,
  name: 'Budget & Goals',
  icon: <FiTarget />
}, {
  id: 5,
  name: 'Settings',
  icon: <IoSettingsOutline />
}]