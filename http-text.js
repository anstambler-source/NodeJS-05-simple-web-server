import http from "node:http";
import dotenv from "dotenv";

dotenv.config();

const port = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
    const url = new URL(req.url, `http://${req.headers.host}`);
    const name = url.searchParams.get("name");

    res.writeHead(200, {"Content-Type": "text/html; charset=utf-8"});
    if (name) {
        res.end(`<h1>Hello ${name}!</h1>`);
        return
    }
    res.end('<h1>Not Found</h1>');
})

server.listen(port, () => console.log(`Server listening on port ${port}, Press Ctrl-C to stop`));