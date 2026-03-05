import { v4 as uuid } from "uuid"
import { broadcast } from "../websocket/socket.server.js"
import calculateRiskScore from "../utils/riskScore.js"

const drivers = ["DRV101","DRV102","DRV201"]
const events = ["speeding","harsh_brake","drowsy","normal"]

let riskScore = 0

function generateEvent(){

 const driverId =
  drivers[Math.floor(Math.random()*drivers.length)]

 const eventType =
  events[Math.floor(Math.random()*events.length)]

 const speed = Math.floor(Math.random()*110)

 return {
  driverId,
  eventType,
  speed,
  tripId:"TRIP-"+uuid().slice(0,6)
 }

}

function startSimulation(){

 setInterval(()=>{

  const event = generateEvent()

  // risk score calculate
  riskScore = calculateRiskScore(event, riskScore)

  // frontend ko send
  broadcast({
    ...event,
    riskScore
  })

 },2500)

}

export default startSimulation