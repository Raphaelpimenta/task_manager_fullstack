import createApp from "./app";
import 'dotenv/config'

const server = createApp()
const port = process.env.PORT

server.listen(port, () => {
    console.log("Server online! 👌")
})