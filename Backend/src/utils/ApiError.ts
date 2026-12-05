class ApiError extends Error{
    statusCode: number;
    success: boolean;
    errors: string[];

    constructor(
        statusCode:number,
        message: string = "Something went wrong",
        errors: string[] = [],
    ){
      super(message)
      this.statusCode = statusCode;
      this.errors = errors;
      this.success = false;

      Object.setPrototypeOf(this, ApiError.prototype);
    }

}

export {ApiError}