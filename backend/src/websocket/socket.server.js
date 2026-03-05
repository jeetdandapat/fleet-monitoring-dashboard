import { WebSocketServer } from "ws"

let clients=[]

function initSocket(server){

 const wss = new WebSocketServer({server})

 wss.on("connection",(ws)=>{

  clients.push(ws)

  ws.on("close",()=>{
   clients = clients.filter(c=>c!==ws)
  })

 })

}

function broadcast(data){

 clients.forEach(client=>{

  if(client.readyState===1){

   client.send(JSON.stringify(data))

  }

 })

}

export {initSocket,broadcast}