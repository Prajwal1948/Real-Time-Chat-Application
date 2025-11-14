require('dotenv').config();
const express = require('express');
const http = require('http');
const cors = require('cors');
const { Server } = require('socket.io');
const jwt = require('jsonwebtoken');
const db = require('./db');


const authRoutes = require('./routes/auth');
const usersRoutes = require('./routes/users');
const groupsRoutes = require('./routes/groups');


const app = express();
const server = http.createServer(app);
const io = new Server(server, {
cors: {
origin: process.env.FRONTEND_ORIGIN || '*',
methods: ['GET', 'POST']
}
});


app.use(cors({ origin: process.env.FRONTEND_ORIGIN || true }));
app.use(express.json());
app.use('/auth', authRoutes);
app.use('/users', usersRoutes);
// presence map: userId -> socketIds
const presence = new Map();


async function saveMessage(room, sender_id, content) {
await db.query('INSERT INTO messages (room, sender_id, content) VALUES ($1,$2,$3)', [room, sender_id, content]);
}


// socket auth middleware
io.use((socket, next) => {
const token = socket.handshake.auth?.token || socket.handshake.query?.token;
if (!token) return next(new Error('Authentication error'));
try {
const payload = jwt.verify(token, process.env.JWT_SECRET);
socket.user = payload;
return next();
} catch (err) {
return next(new Error('Authentication error'));
}
});


io.on('connection', (socket) => {
const user = socket.user;
const sockets = presence.get(user.id) || new Set();
sockets.add(socket.id);
presence.set(user.id, sockets);


io.emit('presence:update', Array.from(presence.keys()));
socket.join(`user:${user.id}`);


(async () => {
const groupsRes = await db.query('SELECT group_id FROM group_members WHERE user_id=$1', [user.id]);
for (const row of groupsRes.rows) {
const room = `group:${row.group_id}`;
socket.join(room);
}
})();


socket.emit('connected', { userId: user.id });


socket.on('join', (room) => socket.join(room));
socket.on('leave', (room) => socket.leave(room));


socket.on('message', async (payload) => {
const { room, content } = payload;
if (!room || !content) return;
const msg = {
room,
content,
sender_id: user.id,
created_at: new Date()
};
await saveMessage(room, user.id, content);
io.to(room).emit('message', msg);
});


socket.on('disconnect', () => {
const sockets = presence.get(user.id);
if (sockets) {
sockets.delete(socket.id);
if (sockets.size === 0) presence.delete(user.id);
else presence.set(user.id, sockets);
}
io.emit('presence:update', Array.from(presence.keys()));
});
});


const PORT = process.env.PORT || 4000;
server.listen(PORT, () => console.log('Server listening on', PORT));