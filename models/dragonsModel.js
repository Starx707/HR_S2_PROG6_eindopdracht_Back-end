import mongoose from "mongoose";

const dragonSchema = new mongoose.Schema({
        species: {type: String, required: true},
        desc: {type: String, required: true},
        dClass: {type: String, required: true},
        flock: {type: String},
        origin: {type: String},
        trainability: {type: Number, min: 0, max: 10},
    },
    {
        toJSON: {
            virtuals: true,
            versionKey: false,
            transform: (doc, ret) => {
                ret._links = {
                    self: {
                        href: process.env.BASE_URI + ret._id, //change to details?
                    },
                    collection: {
                        href: process.env.BASE_URI,
                    },
                };

                delete ret._id;
            },
        },
    });

const Dragon = mongoose.model("Dragon", dragonSchema);

export default Dragon;