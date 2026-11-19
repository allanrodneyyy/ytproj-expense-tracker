import { ToastContainer, Flip } from "react-toastify";
import { Toast } from "../../utils/Toast";

export function ErrorHandler({ serverMessage }) {

  const toast = new Toast();
  const ERROR_MESSAGE = serverMessage;

  if (ERROR_MESSAGE.includes(502)) {

  }

}