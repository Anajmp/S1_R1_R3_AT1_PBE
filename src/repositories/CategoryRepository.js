import pool from "../database/connection.js";

class CategoryRepository {
    async getAllCategorias(){
    const [rows] = await pool.query('SELECT * FROM Categorias');
    return rows;
}

    async getById(id) {
    const [rows] = await pool.query('SELECT * FROM categorias WHERE id = ?', [id]);
    return rows[0];
}

    async updateStatus(id, status) {
    const [rows] = await pool.query('UPDATE categorias SET status =? WHERE id = ?', [status, id]);
    return rows;
}

    async createCategoria(categoria) {
    const {nome,descricao} = categoria;

    const [result] = await pool.query (`INSERT INTO categorias (nome,descricao) VALUES (?,?)`, [nome,descricao]) 
    return result.insertId
}

    async updateCategoria(id, categoria) {
    const {nome,descricao} = categoria;

    const [result] = await pool.query (` UPDATE categorias SET nome = ?, descricao = ? WHERE id = ? `, [nome,descricao, id])
    return result.affectedRows;
}

    async deleteCategoria(id) {
    const [result] = await pool.query(`DELETE FROM categorias WHERE id = ?`, [id])
    return result.affectedRows;
}

    async countByCategoria(id){
        const [rows] = await pool.query('SELECT COUNT(*) as total FROM categorias WHERE id =?', [id])
        return rows[0].total;
    }

}

export default new CategoryRepository(); 