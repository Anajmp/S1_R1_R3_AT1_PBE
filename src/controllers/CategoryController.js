import CategoryService from '../services/CategoryService.js'

class CategoryController{
    async index(req, res) {
    try {
    const categoria = await CategoryService.listar();
    res.json(categoria);
    } catch (error) {
    (console.log(error));
    return res.status(500).json({ error: "Erro ao buscar categorias" });
    }
}

async store(req, res) {
    try {
    const categoria = req.body;

    await CategoryService.criarCategory(categoria);
    res.status(201).json({ message: "Categoria criada com sucesso!" });
    } catch (error) {
    return res.json({ error: "Erro ao criar categorias" });
    }

}

async  update(req, res) {
    try {
    const { id } = req.params;
    const categoria = req.body;

    await CategoryService.atualizarCategory(id, categoria);
    res.status(201).json({ message: "Categorias atualizada com sucesso" });
    } catch (error) {
    res.json({ error: "Erro ao atualizar categorias" });
    }
}
async  destroy(req, res) {
    try {
    const { id } = req.params;

    await CategoryService.delete(id);
    res.status(201).json({ message: "Categoria deletada com sucesso" });
    } catch (error) {
    res.json({ error: "Erro ao deletar categoria" });
    }
}

}

export default new CategoryController()