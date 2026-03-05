import { useEffect, useState } from "react"

import socket from "../services/socket"

import MetricCard from "./MetricCard"
import EventTable from "./EventTable"
import AlertCard from "./AlertCard"
import VideoFeed from "./VideoFeed"

import { FaRoad } from "react-icons/fa"
import { FaUser } from "react-icons/fa"
import { FaExclamationTriangle } from "react-icons/fa"
import { FaShieldAlt } from "react-icons/fa"

import "../styles/dashboard.css"

function Dashboard(){

 const [events,setEvents] = useState([])
 const [violations,setViolations] = useState(0)
 const [riskScore,setRiskScore] = useState(0)
 const [drivers,setDrivers] = useState(new Set())
 const [trips,setTrips] = useState(new Set())
 const [alert,setAlert] = useState(null)

 useEffect(()=>{

  const handleMessage = (msg)=>{

   const data = JSON.parse(msg.data)

   setEvents(prev => [data,...prev.slice(0,20)])

   if(data.eventType !== "normal"){
    setViolations(v => v + 1)
   }

   setRiskScore(prev => {

    let newScore = prev

    if(data.eventType === "speeding") newScore += 10
    else if(data.eventType === "harsh_brake") newScore += 8
    else if(data.eventType === "drowsy") newScore += 15
    else newScore -= 3

    if(newScore > 100) newScore = 100
    if(newScore < 0) newScore = 0

    return newScore
   })

   if(data.speed > 70){

    setAlert({
     speed:data.speed,
     driver:data.driverId
    })

    setTimeout(()=>{
     setAlert(null)
    },6000)

   }

   setDrivers(prev => new Set([...prev,data.driverId]))
   setTrips(prev => new Set([...prev,data.tripId]))

  }

  socket.onmessage = handleMessage

  return ()=>{ socket.onmessage = null }

 },[])

 return(

 <div className="dashboard">

  <h2 className="title">
   Fleet Monitoring Dashboard
  </h2>

  <AlertCard
   speed={alert?.speed}
   driver={alert?.driver}
  />

  <div className="metrics">

   <MetricCard
    title="Total Trips"
    value={trips.size}
    icon={<FaRoad />}
   />

   <MetricCard
    title="Live Drivers"
    value={drivers.size}
    icon={<FaUser />}
   />

   <MetricCard
    title="Violation Count"
    value={violations}
    icon={<FaExclamationTriangle />}
   />

   <MetricCard
    title="Risk Score"
    value={riskScore}
    icon={<FaShieldAlt />}
   />

  </div>

  <div className="content-row">

   <div className="events-container">

    <h3>Driver Events</h3>

    <EventTable events={events}/>

   </div>

   <div className="video-container">

    <VideoFeed/>

   </div>

  </div>

 </div>

 )

}

export default Dashboard