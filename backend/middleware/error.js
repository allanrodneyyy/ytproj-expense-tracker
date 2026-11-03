const errorHandler = (err, req, res, next) => {
  res.status(404).json({ msg: err });
}

export default errorHandler;