import express from "express";
import mongoose from "mongoose";
import router from "./routes/dragonsRouter.js"

// TODO: add middleware & a null check (if something has been deleted)


const app = express();

try {
    await mongoose.connect(process.env.MONGODB_URI);

    // TODO: middleware toevoegen voor urlencoded en json parsen
    //app.middleware

    app.use("/dragons", router);

} catch (e) {
    app.use((req, res) => {
        res.status(500).json({
            message: "Database broke :'3"
        });
    });
}

app.listen(process.env.EXPRESS_PORT, () => {
    console.log(`Server is listening on ${process.env.EXPRESS_PORT}`);
});