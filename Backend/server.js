import http from "http";
import app from "./app.js";
import { initailzeSocket } from "./socket.js";

const port = process.env.PORT || 8000;
const server = http.createServer(app);

initailzeSocket(server);

server.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
server.on("error", (err) => {
  console.error("Server error:", err);
});
