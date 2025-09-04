import {Log} from "../middleware/log.js";

export function loggingMiddleware(req, res, next) {
  const { method, url } = req;
  Log("backend", "info", "middleware", `Incoming request: ${method} ${url}`);
  res.on("finish", () => {
    Log("backend", "error", "handler", "received string, expected bool");
  });
  next();
}  
