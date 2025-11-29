// function add(a, b) {

//     console.log(a + b);
// };
// add(2, 3);

const express = require('express');

const app = express

app.get('/', async (req, res) => {
    res.send("hello world")
})

app.listen(8080, () => {
    console.log("server running")
}
)