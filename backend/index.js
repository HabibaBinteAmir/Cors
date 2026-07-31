import e from "express";


const app =e();

app.get("/", (req,res)=>{
    res.send("this is home route ");
} );
app.get("http://localhost:4000/api/jokes",(req,res)=>{
   const jokes = [
  {
    id: 1,
    title: "Programmer vs Nature",
    joke: "Why don't programmers like nature? It has too many bugs."
  },
  {
    id: 2,
    title: "JavaScript Humor",
    joke: "Why did the JavaScript developer wear glasses? Because they couldn't C#."
  },
  {
    id: 3,
    title: "Java Developer",
    joke: "Why do Java developers wear glasses? Because they don't C#."
  },
  {
    id: 4,
    title: "Cold Computer",
    joke: "Why was the computer cold? It left its Windows open."
  },
  {
    id: 5,
    title: "Broke Developer",
    joke: "Why did the developer go broke? Because they used up all their cache."
  }
];
  res.send(jokes);
    
})
 const port = process.env.PORT||4000;

 app.listen(port,()=>{
    console.log("server is running");
    
 })
 