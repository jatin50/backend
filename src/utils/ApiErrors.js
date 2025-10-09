class APIErrors extends Error {
  constructor(message,
     status,
      stack ="" ,
      error = []) {
    super(message);
    this.status = status;
    this.stack = stack;
    this.message = message;
    this.error = error;
    if(stack){
        this.stack = stack;
    }else{
        Error.captureStackTrace(this, this.constructor);
    }
}
}
export { APIErrors };