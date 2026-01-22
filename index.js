import express from "express";
import mongoose from "mongoose";
import router from "./routes/dragonsRouter.js"

// null check (if something has been deleted)


const app = express();

try {
    await mongoose.connect(process.env.MONGODB_URI);

    app.use(express.json());
    app.use(express.urlencoded({extended: true}));
    // app.use(cors({}))
    // app.options()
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