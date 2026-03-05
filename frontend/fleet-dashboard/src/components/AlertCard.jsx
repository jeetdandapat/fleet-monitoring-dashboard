function AlertCard({speed,driver}){

 if(!speed || speed <= 70) return null

 return(

  <div className="alert-banner">

   ⚠ Speed Violation Detected — Driver {driver} : {speed} km/h

  </div>

 )

}

export default AlertCard