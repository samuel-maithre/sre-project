const express = require("express")
const app = express();

const morgan = require("morgan")
app.use(morgan("combined"))


app.use(express.json());

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});

//root
app.get("/", (req,res)=>{
  res.send({message: "Server running, start your work"})
})

//Health check
app.get("/health", (req,res)=>{
  res.status(200).send("OK");
});

//Fast Response
app.get("/fast", (req,res) => {
  res.json({message: "Fast response"});
});

//slow response
app.get("/slow", async (req,res) =>{
  await new Promise(resolve => setTimeout(resolve, 5000));
  res.json({message: "Slow response(5s delay"});
});

//Error endpoint
app.get("/error", (req,res) =>{
  res.status(500).json({error: "Internal server error"});
});

//crash endpoint
app.get("/crash", (req,res)=>{
  res.send("Crashing server ...");
  process.exit(1);
});

//cpu spike simulation
app.get("/cpu",(req,res)=>{
  const start = Date.now();
  while (Date.now() - start < 5000){
    Math.random() * Math.random();
  }
  res.send("CPU spike simulated");
})