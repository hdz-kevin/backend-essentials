 
/**
 * The backend is just Hardware running Software that is connected to the Internet
 * that listens for a incoming network requests to it's IP address on a specific
 * port number which is basically just a subdirectory within the IP address.
 * 
 * So, the IP address is the address of the device, and the port is a location within the device
 * 
 */

const express = require("express");
const port = 8383;

const app = express();

/**
 * The address of this server connected to the network is:
 * URL -> http://localhost:8383 
 * IP -> 127.0.0.1:8383
 */

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
