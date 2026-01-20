import express from "express";
import Dragon from "../models/dragonsModel.js";
import {faker} from "@faker-js/faker/locale/nl";

const router = express.Router();

router.use((req, res, next) => {
    if (req.headers.accept && req.headers.accept === "application/json") { //req.headers.accept is another way to do it
        next();
    } else {
        if (req.method === "OPTIONS") {
            next();
        } else {
            res.status(406).json({message: "Webservice only supports json. Did you forget the Accept header?"})
        }
    }

})

router.get("/", async (req, res) => {
    const dragons = await Dragon.find({});

    const dragonCollection = {
        items: dragons,
        _links: {
            self: {
                href: process.env.BASE_URI
            },
            collection: {
                href: process.env.BASE_URI
            }
        }
    }

    res.json(dragonCollection);
});

router.options("/", (req, res) => {
    res.header("Allow", "GET, POST, OPTION");
    res.status(204).send();
})


//POST overload for SEED method
router.post("/", (req, res, next) => {

    if (req.body?.method && req.body?.method === "SEED") {
        //const notes = []

        //await Note.deleteMany({})

        //the amount of times to run seeder code, if data in the body and if amount is there then use that otherwise 10
        //const amount = req.body?.amount ?? 10;

        const fakeData = Dragon({
            species: faker.lorem.slug(5),
            desc: faker.lorem.text(),
            dClass: faker.person.firstName(),
            flock: faker.lorem.slug(1),
            origin: faker.lorem.slug(1),
            trainability: faker.number.int(10)
        });
        fakeData.save();
        res.json(fakeData)
    } else {
        next();
    }
})

router.post("/", (req, res) => {
    const dragon = Dragon({
        species: req.body.species,
        desc: req.body.desc,
        dClass: req.body.dClass,
        flock: req.body.flock,
        origin: req.body.origin,
        trainability: req.body.trainability
    });
    dragon.save();
    res.json(dragon)
})

//Normal post
router.post("/seed", (req, res) => {
    // TODO: edit the data of dragon to match the model!!

    //empty previous
    //for loop for more data to be made

    const fakeData = Dragon({
        species: faker.lorem.slug(5),
        desc: faker.lorem.text(),
        dClass: faker.person.firstName(),
        flock: faker.lorem.slug(1),
        origin: faker.lorem.slug(1),
        trainability: faker.number.int(10)
    });
    fakeData.save();
    res.json(fakeData)
})

router.get("/:id", async (req, res) => {
    const dragonId = req.params.id;

    try {
        const dragon = await Dragon.findById(dragonId) //missing something here
        res.json(dragon);
    } catch (e) {
        res.status(404).send();
    }
})


export default router;