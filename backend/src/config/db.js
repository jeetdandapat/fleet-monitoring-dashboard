import mysql from "mysql2/promise"

const pool = mysql.createPool({
 host:"localhost",
 user:"root",
 password:"",
 database:"fleet_ai"
})

export default pool