const express = require('express');
const { getVolunteer, deleteVolunteer, registerVolunteer } = require('../controllers/volunteer');
const router = express.Router();

router.get('/', getVolunteer);
router.post('/', registerVolunteer);   // ← correct
router.delete('/:id', deleteVolunteer);

module.exports = router;
