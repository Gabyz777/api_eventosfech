const eventoModel = require('../models/eventoModel');

// getAll
exports.getEventos = async (req, res) => {
    try {
        const eventos = await eventoModel.findAll();
        res.json(eventos);
    } catch (err) { 
        console.error('Erro ao buscar eventos:', err); 
        res.status(500).json({ error: 'Erro interno ao buscar eventos' }); 
    } 
};

// getById 
exports.getEventosById = async (req, res) => {
    try {
        const evento = await eventoModel.findById(req.params.id);
        if (!evento) return res.status(404).json({ error: 'Evento não encontrado' });
        res.json(evento);
    } catch (err) {
        res.status(500).json({ error: 'Erro ao buscar evento por ID' });
    }
};

// search 
exports.searchEventos = async (req, res) => {
    const { filtro } = req.query;

    try {
        let eventos;
        if (filtro) {
            eventos = await eventoModel.findByName(filtro);
        } else {
            eventos = await eventoModel.findById(parseInt(filtro));
        }
        res.json(eventos);
    } catch (err) {
        res.status(500).json({ error: 'Erro interno ao buscar evento' });
    }
};

// create 
exports.createEventos = async (req, res) => {
    const { nome, organizador, data_evento, capacidade, tipo, descricao } = req.body; 
    
    if (!nome || !organizador || !data_evento || !capacidade || !tipo) {
        return res.status(400).json({ error: 'Todos os campos são necessários.' }); 
    } 

    try { 
        const novoEvento = await eventoModel.create(nome, organizador, data_evento, capacidade, tipo, descricao); 
        res.status(201).json(novoEvento);  
    } catch (err) { 
        console.error('Erro ao criar evento:', err); 
        res.status(500).json({ error: 'Erro interno ao criar evento' });
    }
};

// update 
exports.updateEventos = async (req, res) => {
    const { id } = req.params;
    const { nome, organizador, data_evento, capacidade, tipo, descricao } = req.body;

    try {
        const updatedEvento = await eventoModel.update(id, nome, organizador, data_evento, capacidade, tipo, descricao);
        if (!updatedEvento) return res.status(404).json({ error: 'Evento não encontrado.' });
        res.json(updatedEvento);
    } catch (err) {
        res.status(500).json({ error: 'Erro ao atualizar evento' });
    }
};

// delete
exports.deleteEventos = async (req, res) => {
    const { id } = req.params;
    try {
        const deletedEvento = await eventoModel.delete(id);
        res.json(`Evento deletado: ${deletedEvento.nome}`);
    } catch (err) {
        res.status(500).json({ error: 'Erro interno ao deletar evento' });
    }
};