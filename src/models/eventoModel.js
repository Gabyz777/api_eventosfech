const pool = require('../config/db');

//get
exports.findAll = async () => {
    const text = 'SELECT id, nome, organizador, data_evento, capacidade, tipo, descricao FROM eventos ORDER BY id'; 
    const result = await pool.query(text);
    return result.rows;
}

//get by id
exports.findById = async (id) => {
    const text = 'SELECT id, nome, organizador, data_evento, capacidade, tipo, descricao FROM eventos WHERE id = $1'; 
    const result = await pool.query(text, [id]);
    return result.rows[0];
}

//get by name
exports.findByName = async (nome) => {
    const text = 'SELECT id, nome, organizador, data_evento, capacidade, tipo, descricao FROM eventos WHERE LOWER(nome) LIKE LOWER($1) ORDER BY id'; 
    const values = [`%${nome}%`];
    const result = await pool.query(text, values);
    return result.rows;
}

exports.searchEventos = async (filtro) => { 
    const text = 'SELECT id, nome, organizador, data_evento, capacidade, tipo, descricao FROM eventos WHERE id = $1 OR LOWER(nome) LIKE LOWER($2) ORDER BY id'; 
    const values = [filtro, `%${filtro}%`]; 
    const result = await pool.query(text, values); 
    return result.rows; 
};

//post
exports.create = async (nome, organizador, data_evento, capacidade, tipo, descricao) => { 
    const text = `
        INSERT INTO eventos (nome, organizador, data_evento, capacidade, tipo, descricao)
        VALUES($1, $2, $3, $4, $5, $6) 
        RETURNING *`; 
    const values = [nome, organizador, data_evento, capacidade, tipo, descricao];  
    const result = await pool.query(text, values); 
    return result.rows[0]; 
};

//put
exports.update = async (id, nome, organizador, data_evento, capacidade, tipo, descricao) => {
    const text = `
        UPDATE eventos 
        SET nome = $1, organizador = $2, data_evento = $3, capacidade = $4, tipo = $5, descricao = $6 
        WHERE id = $7 
        RETURNING *`; 
    const values = [nome, organizador, data_evento, capacidade, tipo, descricao, id]; 
    const result = await pool.query(text, values); 
    return result.rows[0];
};

//delete
exports.delete = async (id) => {
    const text = 'DELETE FROM eventos WHERE id = $1 RETURNING *';
    const values = [id];
    const result = await pool.query(text, values);
    return result.rows[0]; 
};