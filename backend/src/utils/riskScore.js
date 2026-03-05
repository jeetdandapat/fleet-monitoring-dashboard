function calculateRiskScore(event, currentScore = 0){

 let score = currentScore

 if(event.speed > 80){
  score += 20
 }

 if(event.eventType === "harsh_brake"){
  score += 15
 }

 if(event.eventType === "drowsy"){
  score += 25
 }

 return score
}

export default calculateRiskScore