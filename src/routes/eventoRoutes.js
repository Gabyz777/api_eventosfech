const express = require('express');
const router = express.Router();
const eventoController = require('../controller/eventoController');

router.get('/', eventoController.getEventos);
router.get('/buscar', eventoController.searchEventos);
router.get('/:id', eventoController.getEventosById);
router.post('/', eventoController.createEventos);
router.put('/:id', eventoController.updateEventos);
router.delete('/:id', eventoController.deleteEventos);

module.exports = router;