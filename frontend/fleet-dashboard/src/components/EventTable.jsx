import { useEffect, useRef } from "react"

function getBadge(type){

 if(type==="speeding") return "badge red"
 if(type==="drowsy") return "badge blue"
 if(type==="harsh_brake") return "badge orange"

 return "badge"

}

function EventTable({events}){

 const tableRef = useRef()

 useEffect(()=>{

  if(tableRef.current){
   tableRef.current.scrollTop = 0
  }

 },[events])

 return(

 <div className="table-scroll" ref={tableRef}>

 <table className="event-table">

  <thead>

   <tr>
    <th>Driver ID</th>
    <th>Event</th>
    <th>Speed</th>
    <th>Trip</th>
    <th>Time</th>
   </tr>

  </thead>

  <tbody>

  {events.map((e,i)=>(

   <tr key={i}>

    <td>{e.driverId}</td>

    <td>
     <span className={getBadge(e.eventType)}>
      {e.eventType}
     </span>
    </td>

    <td>{e.speed} km/h</td>

    <td>{e.tripId}</td>

    <td>{new Date().toLocaleTimeString()}</td>

   </tr>

  ))}

  </tbody>

 </table>

 </div>

 )

}

export default EventTable