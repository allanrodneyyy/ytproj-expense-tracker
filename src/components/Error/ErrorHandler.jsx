import { Toast } from "../../utils/Toast";

export function ErrorHandler({ isServerError }) {

  const toast = new Toast();
  const ERROR_MESSAGE = isServerError.err.message;
  const WHERE_MESSAGE = isServerError.text;

  if (ERROR_MESSAGE.includes(422)) {
    toast.error(`There was an error ${WHERE_MESSAGE}`)
  }

}