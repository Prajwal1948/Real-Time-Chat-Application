const express = require('express');
const router = express.Router();
const authenticate = require('../middleware/auth');
const db = require('../db');


// get all users (basic)
router.get('/', authenticate, async (req, res) => {
try {
const result = await db.query('SELECT id, name, email FROM users WHERE id != $1', [req.user.id]);
res.json(result.rows);
} catch (err) {
console.error(err);
res.status(500).json({ error: 'Server error' });
}
});


// get message history for a room
router.get('/messages/:room', authenticate, async (req, res) => {
try {
const room = req.params.room;
const result = await db.query(
'SELECT id, room, sender_id, content, created_at FROM messages WHERE room=$1 ORDER BY created_at ASC LIMIT 500',
[room]
);
res.json(result.rows);
} catch (err) {
console.error(err);
res.status(500).json({ error: 'Server error' });
}
});


module.exports = router;