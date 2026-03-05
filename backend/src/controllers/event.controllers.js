import { saveEvent } from "../models/event.model.js"

export async function createEvent(req,res){

 try{

  await saveEvent(req.body)

  res.json({message:"event saved"})

 }catch(err){

  res.status(500).json({error:err.message})

 }

}