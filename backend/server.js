import express from "express"
import cors from "cors"
import http from "http"

import routes from "./src/routes/event.routes.js"
import { initSocket } from "./src/websocket/socket.server.js"
import startSimulation from "./src/services/simulator.service.js"

const app = express()

app.use(cors())
app.use(express.json())

app.use("/api",routes)

const server = http.createServer(app)

initSocket(server)

startSimulation()

server.listen(5000,()=>{

 console.log("Server running on port 5000")

})