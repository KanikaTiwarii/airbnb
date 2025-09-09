const express = require('express');
const path = require('path');

const storeRouter = require("./routes/storeRouter");
const {hostRouter} = require("./routes/hostRouter");
const rootDir = require("./utils/pathUtil");

const app = express();

app.set('view engine','ejs');
app.set('views','views');

app.use((req,res,next)=>{
   console.log(req.url,req.method);
   next();
});
app.use(express.static(path.join(rootDir,'public')));

app.use(express.urlencoded());
app.use(storeRouter);

//app.use(hostRouter); 
app.use("/host",hostRouter);///host will concatinate to the paths of hostRouter

const errcontroller = require("./controllers/hostController");
app.use(errcontroller.use404);

const PORT = 3001;

app.listen(PORT,()=>{
   console.log(`sever is running on http://localhost:${PORT}`);

});