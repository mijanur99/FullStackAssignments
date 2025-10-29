import express from 'express'; 
const PORT=3000; // Define the port number
const app = express(); // Initialize the Express application by creating an instance of express server

app.get('/', (req, res) => {
   return res.send('Hello World!'); // Send a simple text response
});
//using return at the time of response is recommended

app.get('/about', (req, res) => {
   return res.json({ message: 'About Us' }); // Send a JSON response
});c

app.get('/contact', (req, res) => {
   return res.json({ message: 'Contact Us' }); // Send a JSON response
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`); // Start the server and listen on the specified port
});
