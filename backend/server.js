    import express from "express";
    import dotenv from "dotenv";
    dotenv.config();

    import app from "./src/app.js";
    import connectDB  from "./src/config/db.js";

    const port = 3000;


    connectDB().then(()=>{
    app.listen(port, () => {
        console.log(`server is running on port ${port}`);
    });
    })
