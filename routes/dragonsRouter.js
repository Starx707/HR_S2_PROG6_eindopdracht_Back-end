import express from "express";
import Dragon from "../models/dragonsModel.js";
import {faker} from "@faker-js/faker/locale/nl";

//TODO: add a delete functionality


const router = express.Router();

router.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*')

    if (req.headers.accept && req.headers.accept === "application/json") {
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
    const dragons = await Dragon.find({}).select('-desc');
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

    //If-Modified-Since header
    res.json(dragonCollection);
});

router.get("/:id", async (req, res) => {
    const dragonId = req.params.id;

    try {
        const dragon = await Dragon.findById(dragonId) //missing something here

        if (dragon === null) {
            res.status(404).send();
        } else {
            res.json(dragon);
        }
    } catch (e) {
        res.status(404).send();
    }
})

router.options("/", (req, res) => {
    res.header('Access-Control-Allow-Methods', 'GET, OPTIONS, POST')
    res.header('Access-Control-Allow-Headers', 'Content-Type, Accept')
    res.header('Allow', 'GET, OPTIONS, POST');

    res.status(204).send();
})

router.options("/:id", (req, res) => {
    res.header('Access-Control-Allow-Methods', 'GET, OPTIONS, DELETE, PUT')
    res.header('Access-Control-Allow-Headers', 'Content-Type, Accept')
    res.header('Allow', 'GET, OPTIONS, DELETE, PUT');

    res.status(204).send();
})


//POST overload for SEED method - extra security
router.post("/", async (req, res, next) => {

    try {
        if (req.body?.method && req.body?.method === "SEED") {
            //const notes = []

            await Dragon.deleteMany({})

            //the amount of times to run seeder code, if data in the body and if amount is there then use that otherwise 10
            //const amount = req.body?.amount ?? 10;
            const fakeDatas = [];

            for (let i = 0; i < 10; i++) {
                const fakeData = Dragon({
                    species: faker.lorem.slug(5),
                    desc: faker.lorem.text(),
                    dClass: faker.person.firstName(),
                    flock: faker.lorem.slug(1),
                    origin: faker.lorem.slug(1),
                    trainability: faker.number.int(10)
                });
                fakeData.save();
                fakeDatas.push(fakeData);
            }

            res.status(201).json(fakeDatas)
        } else {
            next();
        }
    } catch (e) {
        res.status(415).send();
    }
})


//Normal (seeder) post
router.post("/seed", (req, res) => {

    try {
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
    } catch (e) {
        res.status(415).send();
    }
})

//user input
router.post("/", (req, res) => {

    const {species, desc, dClass} = req.body
    if (species && desc && dClass && species !== "" && desc !== "" && dClass !== "") {
        try {
            const dragon = Dragon({
                species: req.body.species,
                desc: req.body.desc,
                dClass: req.body.dClass,
                flock: req.body.flock,
                origin: req.body.origin,
                trainability: req.body.trainability
            });
            dragon.save();
            res.status(201).json(dragon)
        } catch (e) {
            res.status(415).send();
        }
    } else {
        res.status(400).send();
    }
})

router.put("/:id", async (req, res) => {
    const dragonId = req.params.id;

    const {species, desc, dClass} = req.body
    if (species && desc && dClass && species !== "" && desc !== "" && dClass !== "") {
        try {
            const dragon = await Dragon.findByIdAndUpdate(dragonId, req.body, {returnDocument: 'after'});
            res.status(200).json(dragon)
        } catch (e) {
            res.status(415).send(e.message);
        }
    } else {
        res.status(400).send();
    }
})

router.delete("/:id", async (req, res) => {
    const dragonId = req.params.id;

    try {
        const dragon = await Dragon.findByIdAndDelete(dragonId)
        if (dragon === null) {
            res.status(404).send();
        } else {
            res.status(204).send();
        }
    } catch (e) {
        res.status(404).send();
    }
})

export default router;