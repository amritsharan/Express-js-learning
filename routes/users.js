const express = require('express');
const router = express.Router();

router.get("/", (req, res) => {
    res.send("user list");
});

router.get("/new", (req, res) => {
    res.send("new user form");
});

router.post("/", (req, res) => {
    res.send("create user");
});

router.route("/:id")
    .get((req, res) => {
        res.send("get user with id " + req.params.id);
    })
    .put((req, res) => {
        res.send("update user with id " + req.params.id);
    })
    .delete((req, res) => {
        res.send("delete user with id " + req.params.id);
    });

router.put("/admin", (req, res) => {
    res.send("update user");
});

router.param('id', (req, res, next, id) => {
    console.log("Id: " + id);
    next();
});

module.exports = router;

