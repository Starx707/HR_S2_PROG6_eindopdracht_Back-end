import mongoose from "mongoose";

const dragonSchema = new mongoose.Schema({
    species: {type: String},
    desc: {type: String},
    dClass: {type: String},
    flock: {type: String},
    origin: {type: String},
    trainability: {type: Number}
});

const Dragon = mongoose.model("Dragon", dragonSchema);

export default Dragon;