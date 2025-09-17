import express from 'express';
import cookieParser from 'cookie-parser';

const app = express();
const PORT = 3000;

// Middleware
app.use(cookieParser());

// HTTP Requests
app.get('/', (req,res)=>{
  res.cookie('new_cookie', 'express-app')
  res.status(201).json({
    message: "Cookies created successfully."
  })
})

app.get('/info', (req,res)=>{
  res.status(201).json({ message: 'Hello User!' });
})

app.get('/remove_cookies', (req,res)=>{
  res.clearCookie('new_cookie');
  res.status(200).json({
    message: "Cookies remove successfully."
  })
})


app.listen(PORT, ()=>{
  console.log(`Server is running on http://localhost:${PORT}`)
})