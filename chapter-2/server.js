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

let data = ['james']

/**
 * Middleware -> It's a configuration that slams inbetween the incoming request
 * and interpreting that request. So, it's executed before hitting the endpoint.
 *
 *  express.json() is a built-in middleware that parses incoming request body data as JSON object.
 *  Basically configures our server to expect JSON data
 */
app.use(express.json())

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
  res.send(`
        <body style="background-color: #232534; color: #CED1E3">
          <h1>Data:</h1>
          <p>${JSON.stringify(data, null, 2)}</p> 
          <a href="/dashboard" style="color: #CED1E3">Dashboard</a>

          <script>
            console.log('The server say "Hey There"')
          </script>
        </body>
    `)
})

app.get('/dashboard', (req, res) => {
  res.status(200).send(`
        <body style="background-color: #232534; color: #CED1E3">
          <h1>Dashboard</h1>
          <a href="/" style="color: #CED1E3">Home</a>
        </body>
    `)
})

/**
 * CRUD Operations
 * Each CRUD operation has a HTTP Method associated with it
 *   - CREATE -> POST: Used to create or add new resources to the server
 *   - READ -> GET: Used to retrieve or get existing resources from the server
 *   - UPDATE -> PUT: Used to update or replace existing resources on the server
 *   - DELETE -> DELETE: Used to delete existing resources from the server
 */

// API endpoints
//  This enpoints don't send back html. They send back data or do some action based on the request
app.get('/api/data', (req, res) => {
  console.log('This one was for data')
  res.send(data)
})

/**
 * HTTP POST requests allow to create or add new data in the server
 */
app.post('/api/data', (req, res) => {
  // someone wants to create a user (for example when they click a sign up button)
  // The user clicks the sign up button after entering their credentials, and
  // their browser is wired up to send out a network request to the server to
  // handle that action
  const { name = 'None' } = req.body

  data = [...data, name]
  console.log(data)

  res.status(201).json(data)
})

app.delete('/api/data', (req, res) => {
  data.pop()
  res.status(204).send('Last user deleted successfully!')
})

/**
 * The address of this server connected to the network is:
 * URL -> http://localhost:8383
 * IP -> 127.0.0.1:8383
 */

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`)
})
