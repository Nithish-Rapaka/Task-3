const express = require('express');
const app = express();
const PORT = 3000;
const bookRoutes=require('./routes/route');
app.use(express.json());
app.use('/',bookRoutes)

app.listen(PORT, () => {
    console.log("Server is started Successfully");
});