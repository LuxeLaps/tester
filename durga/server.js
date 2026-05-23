import express from 'express';
import sum from './sum.js';
const app = express();
const PORT = 8080;

app.listen(PORT , () => {
    console.log(`server is running on gthe port ${PORT}`);
})


app.get("/", async (req, res) => {
    res.json({
        msg : "hiii"
    });
});

app.get("/Sum/:a/:b" , async (req, res) => {
    const {a,b} = req.params;
    res.json({
        // we are extracting the a and b from the parameters that the why they will be string so we have to
        // parse it to the interger that why we write parseInt(a)and same for b
        ans: sum(parseInt(a),parseInt(b))
    })
})