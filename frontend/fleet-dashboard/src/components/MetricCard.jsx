import React from "react"

function MetricCard({title,value,icon}){

 return(

  <div className="metric-card">

   <div className="metric-header">

    <div className="metric-icon">
     {icon}
    </div>

    <div className="metric-title">
     {title}
    </div>

   </div>

   <div className="metric-value">
    {value}
   </div>

  </div>

 )

}

export default MetricCard