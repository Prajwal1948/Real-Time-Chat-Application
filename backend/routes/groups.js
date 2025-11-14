const express = require('express');
const router = express.Router();
const authenticate = require('../middleware/auth');
const db = require('../db');


// create group
router.post('/', authenticate, async (req, res) => {
try {
const { name, members } = req.body; // members: [userId...]
const groupRes = await db.query('INSERT INTO groups (name, owner_id) VALUES ($1,$2) RETURNING id, name', [name, req.user.id]);
const group = groupRes.rows[0];
if (members && members.length) {
for (const m of members) {
await db.query('INSERT INTO group_members (group_id, user_id) VALUES ($1,$2)', [group.id, m]);
}
await db.query('INSERT INTO group_members (group_id, user_id) VALUES ($1,$2)', [group.id, req.user.id]);
}
res.json(group);
} catch (err) {
console.error(err);
res.status(500).json({ error: 'Server error' });
}
});


// list groups current user is member of
router.get('/', authenticate, async (req, res) => {
try {
const result = await db.query(
`SELECT g.id, g.name FROM groups g JOIN group_members gm ON gm.group_id = g.id WHERE gm.user_id = $1`,
[req.user.id]
);
res.json(result.rows);
} catch (err) {
console.error(err);
res.status(500).json({ error: 'Server error' });
}
});


module.exports = router;