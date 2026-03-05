import pool from "../config/db.js"

export async function saveEvent(event){

 const {driverId,eventType,speed,tripId} = event

 await pool.query(
  "INSERT INTO driver_events(driver_id,event_type,speed,trip_id) VALUES (?,?,?,?)",
  [driverId,eventType,speed,tripId]
 )

}