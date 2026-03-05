# Fleet Monitoring Dashboard

## Author

**Jeet Dandapat**


# Project Overview

Fleet Monitoring Dashboard is a **real-time driver behaviour monitoring system**.

The system simulates driver events such as:

* Speeding
* Harsh Braking
* Drowsy Driving

The backend generates driver events and sends them to the frontend dashboard using **WebSocket**, allowing the dashboard to update automatically without refreshing the page.

---

# Features

* Real-time driver event monitoring
* WebSocket live updates
* Driver risk score calculation
* Speed violation alerts
* Driver event history table
* Dashcam video simulation
* Clean React dashboard UI

---


# Backend Setup (Node.js)

Go to backend folder

```
cd backend
```

Install dependencies

```
npm install
```

Start backend server

```
node server.js
```

Backend will run on

```
http://localhost:5000
```

---

# Frontend Setup (React)

Open new terminal and go to frontend folder

```
cd frontend
```

Install dependencies

```
npm install
```

Start React app

```
 npm run dev
```

Frontend will run on

```
http://localhost:3000
```

---

# API Endpoint

Create Driver Event

```
POST /api/event
```

Example request

```
{
  "driverId": "DRV101",
  "eventType": "speeding",
  "speed": 92,
  "tripId": "TRIP101"
}
```

---

# WebSocket Connection

```
ws://localhost:5000
```

Example event

```
{
  "driverId": "DRV204",
  "eventType": "speeding",
  "speed": 95,
  "tripId": "TRIP-A12"
}
```

---

# Risk Score Logic

Speeding → +10
Harsh Brake → +8
Drowsy Driving → +15
Normal Driving → -3

Risk score range:

```
0 - 100
```

---

# Dashboard Components

* Metric Cards (Trips, Drivers, Violations, Risk Score)
* Driver Events Table
* Speed Alert Banner
* Dashcam Video Feed

---

# Conclusion

This project demonstrates a **full-stack real-time fleet monitoring system** using Node.js, Express.js, React.js, MySQL, and WebSocket.

It simulates driver behaviour analytics and displays them in a **live updating dashboard**, similar to modern AI-powered fleet safety platforms.
