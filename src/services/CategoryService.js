
import Category from "../models/CategoryModel.js";
import CategoryRepository from "../repositories/CategoryRepository.js";
import Product from "../models/ProductModel.js";
import ProductRepository from "../repositories/ProductRepository.js";

class CategoryService{
    async listar() {
            return await CategoryRepository.getAllCategorias();
        }

    async criarCategory(data) {
        const categoria = new Category(data);

        return await CategoryRepository.createCategoria(categoria);
    }

    async atualizarCategory(id, data) {
        if (!id) {
            throw new Error("ID da categoria é obrigatório!")
        }

        if(data.categoria_id){
            const categoria = await CategoryRepository.getById(data.categoria_id)

            if(!categoria || categoria.status === 0){
                throw new Error("Categoria inválida ou desativada!")
            }
        }
        const category = new Category(data);
        return await CategoryRepository.updateCategoria(id, category)
    }


    async desativar(id){
        if(!id || isNaN(id)){
            throw new Error("ID da categoria é obrigatório!")
        }

        //Verificando se a categoria existe
        const categoria = ProductRepository.getById(id);

        if(!categoria){
            throw new Error("Categoria não encontrada!")
        }

        //Desativando categoria encontrada
        await CategoryRepository.updateStatus(id, 0);

        //Desativando produtos da categoria
        await CategoryRepository.desativarPorCategoria(id)

        return {message: "Categoria e produtos desativados com sucesso!"}
    }

    async delete(id){
        const totalCategorias = await CategoryRepository.getById(id)
            
        if(!totalCategorias) {
            throw new Error(`Categoria com id ${id} não existe`)
        }

        const totalProdutos = await ProductRepository.countByProduto(id);

        if(totalProdutos > 0){
            throw new Error ("Não é possivel excluir categoria com produtos vinculados")
        }
        
        return await CategoryRepository.deleteCategoria(id);
    }
}

export default new CategoryService();