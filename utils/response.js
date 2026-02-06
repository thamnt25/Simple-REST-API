const success200 = (message, data) => {
  return {
    status: "200",
    message: message,
    data: data,
    timestamp: new Date().toISOString(),
  };
};

const notfound404 = () => {
  return {
    status: "404 Not found",
    message: "Invalid Id",
    timestamp: new Date().toISOString(),
  };
};

const created201 = (data) => {
  return {
    status: "201 Created",
    content_type: "application/json",
    data: data,
    timestamp: new Date().toISOString(),
  };
};

const badRequest = () => {
  return {
    status: "400 Bad Request",
    message: "The server cannot process the request because it is malformed or invalid.",
    timestamp: new Date().toISOString(),
  }
}

module.exports = {
  success200,
  notfound404,
  created201,
  badRequest
};
