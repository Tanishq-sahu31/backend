const express = require("express");

const app = express();

app.get("/", (req, res) => {
    res.send("Hello Netflix Backend!");
});
const movies = [
    // { id: 1, title: "Interstellar" },
    // { id: 2, title: "Inception" }
];
app.use(express.json());
app.post("/movies",(req,res)=>{
    // res.json(movies);
    
    console.log(req.body);
   const { title } = req.body;
   const newMovie = {
    id: movies.length + 1,
    title
};
if(!title){
  return  res.status(400).json({
    "message": "Title is required"
});}
    movies.push(newMovie);
    console.log(movies);
    res.json({
    // "message": `Movie added successfully at index ${movies.length}`,
    // "movie": newMovie,
    movies
});
})
app.delete("/movies/:id", (req, res)=>{
    const id= Number(req.params.id);
    const index=movies.findIndex(movie=>movie.id === id);
    if(index==-1){
         return res.status(404).json({
            "message": "Movie not found" 
        })
    }
    movies.splice(index,1);
    res.json({ message: "Movie deleted successfully"});
})

app.get("/movies/:id", (req, res) => {
    //here req.param will always return string so thats why we have to cinvert it to no.
    const id= Number(req.params.id);
    const movie=movies.find(movie => movie.id === id)
    // for(let i=0;i<movies.length;i++){
    //     if(movies[i].id==id){
    //         return res.json(
    //             movies[i]
    //         )
    //     }
    // }

    if(!movie){
        return res.status(404).json({
            "message": "Movie not found" 
        })
    }
        
    res.json(movie);
});
const server = app.listen(3001, () => {
    console.log("Server is running on port 3001");
});

