import express from 'express';
import cookieParser from 'cookie-parser';

const app = express();
const PORT = 3000;

// Middleware
app.use(cookieParser());

// HTTP Requests
app.get('/create_cookie', (req,res)=>{
  if(req.cookies.username) return res.status(200).json({message:'You are logged in already and so have created a cookie'})
  res.cookie('username', 'chinonso')
  res.status(201).json({
    message: "Cookies created successfully."
  })
})

app.get('/info', (req,res)=>{
  if(req.cookies && req.cookies.username === 'chinonso'){
    res.status(201).json({...req.cookies, message: `Hello ${req.cookies.username}`});
  }else{
    res.status(400).json({ message: "Unauthorize. Please login first."})
  }
})

app.get('/remove_cookies', (req,res)=>{
  if(!req.cookies.username) return res.status(200).json({message:'You have logged out and so have cleared every cookie. '})
  res.clearCookie('username');
  res.status(200).json({
    message: "Cookies remove successfully."
  })
})


app.listen(PORT, ()=>{
  console.log(`Server is running on http://localhost:${PORT}`)
})