import express from 'express';
import 'dotenv/config';
import http, { ServerResponse } from 'http';
import cors from 'cors'
import { connectDB } from './lib/db.js';
import userRouter from './routes/userRoutes.js';
import messageRouter from './routes/messageRoutes.js';
import { Server } from 'socket.io';

//creating server
const app = express();
const server = http.createServer(app);

//initialize socket.io
export const io = new Server(server, {
    cors: { origin: "*" }
})

//store online users
export const userSocketMap = {}; //{userId:socketId}

//socketio connection handler
io.on("connection", (socket) => {
    const userId = socket.handshake.query.userId;
    console.log("User Connected ", userId);

    if (userId) userSocketMap[userId] = socket.id;

    //emit online users to all connected clients
    io.emit("getOnlineUsers", Object.keys(userSocketMap));

    socket.on("disconnect", () => {
        console.log("User Disconnected", userId);
        delete userSocketMap[userId];
        io.emit("getOnlineUsers", Object.keys(userSocketMap))
    })

})
//middleware setup
app.use(express.json({ limit: '4mb' }));
app.use(cors());

//rotues setup
app.use('/api/status', (req, res) => {
    res.send('Server is live!!!')
})
app.use('/api/auth', userRouter);
app.use('/api/messages', messageRouter);


if(process.env.NODE_ENV !== 'production'){
    await connectDB();
    const PORT = process.env.PORT || 5000;
    server.listen(PORT, () => { console.log("Server is running on PORT :: ", PORT) });
}

export default server;




// bcryptjs -- to encrypt passwords and store in mongodb
//cloudinary -- to upload the images in chat and profille images
//cors -- to give access to server fromm any client
//dotenv -- to use environment variables in server
//express -- build backend
//jsonwebtoken -- to authenticate user while signup/login
//mongoose -- to connect server to mongodb
//socket.io -- enable real time chat messaging