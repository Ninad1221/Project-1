const http = require("http");
const fs = require("fs");
const myserver =   http.createServer((req, res) => {
    const log = `${Date.now()}: New Req Recived\n`;
    fs.appendFile("log.txt", log, (err, data) => {
    res.end("Hello From Server");
    });
    
  
});

myserver.listen(8000, () => console.log("Server Started!"));
