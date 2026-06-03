/**
 * The backend is just Hardware running Software that is connected to the Internet
 * that listens for a incoming network requests to it's IP address on a specific
 * port number which is basically just a subdirectory within the IP address.
 *
 * So, the IP address is the address of the device, and the port is a location within the device
 */

const express = require('express')
const port = 8383

const app = express()

/** We need to configure our application to handle different HTTP Methods and routes
 *  HTTP Methods are like:
 * - GET -> Used to retrieve data
 * - POST -> Used to create data
 * - PUT -> Used to update data
 * - DELETE -> Used to delete data
 */

/**
 * ENDPOINT -> HTTP Method + Route (or Path)
 * The method informs the nature of request and the route is a further subdirectory within our server,
 * (basically, we direct the request to the body of code to respond appropriately
 */

// Website endpoints
//  This endpoints are for sending back html and they typically come when a user enters a url in a browser
app.get('/', (req, res) => {
  res.send('<h1>Home Page</h1>')
})

app.get('/dashboard', (req, res) => {
  res.status(202).send('<h1>Dashboard</h1>')
})

// API endpoints
//  This enpoints don't send back html. They send back data or do some action based on the request

const data = {
  username: 'tommy',
  email: 'tommy@tommy.com',
}

app.get('/api/data', (req, res) => {
  console.log('This one was for data')
  res.send(data)
})

/**
 * The address of this server connected to the network is:
 * URL -> http://localhost:8383
 * IP -> 127.0.0.1:8383
 */

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`)
})
