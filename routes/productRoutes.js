
import express from "express";
import { getDB } from "../db.js";
import { ObjectId } from "mongodb";

const router = express.Router();

// 👉 GET all products
router.get("/", async (req, res) => {
  try {
    const db = getDB();
    const data = await db.collection("products").find().toArray();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
router.get("/name/:name", async (req, res) => {
  try {
    const db = getDB();

    const data = await db.collection("products").find({
      name: req.params.name
    }).toArray();

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/age/:age", async (req, res) => {
  try {
    const db = getDB();

    const data = await db.collection("products").find({
      age: Number(req.params.age)
    }).toArray();

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});



// 👉 POST (insert)
router.post("/", async (req, res) => {
  try {
    const db = getDB();
    const result = await db.collection("products").insertOne(req.body);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 👉 PUT (update)
router.put("/:id", async (req, res) => {
  try {
    const db = getDB();
    const result = await db.collection("products").updateOne(
      { _id: new ObjectId(req.params.id) },
      { $set: req.body }
    );
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put("/name/:name", async (req, res) => {
  try {
    const db = getDB();

    const result = await db.collection("products").updateMany(
      { name: req.params.name },   // condition
      { $set: req.body }           // update data
    );

    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const db = getDB();

    const data = await db.collection("products").findOne({
      _id: new ObjectId(req.params.id)
    });

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 👉 DELETE
router.delete("/:id", async (req, res) => {
  try {
    const db = getDB();
    const result = await db.collection("products").deleteOne({
      _id: new ObjectId(req.params.id),
    });
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;