class ApiError extends Error {
  constructor(message, status) {
    super(message);

    this.statusCode = this.statusCode;
  }
}

export default ApiError;
