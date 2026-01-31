const fs= require("fs")

const logger= (req, res, next)=>{
    const log= `${new DataTransfer().toISOString()} | ${req.method} | ${req.originalUrl}\n`;
    fs.appendFileSync("log.txt" , log)
    next()
};

module.exports= logger; 