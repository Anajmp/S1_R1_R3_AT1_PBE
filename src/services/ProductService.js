import Product from "../models/ProductModel.js";
import ProductRepository from "../repositories/ProductRepository.js";
import CategoryRepository from "../repositories/CategoryRepository.js";
import {validarCamposObrigatorios, validarPrecos, validarEstoque } from "../validators/ProductValidator.js";

class ProductService{
    async listar() {
        return await ProductRepository.getAll();
    }
    
    async criarProduto(data) {
        validarCamposObrigatorios(data)
        validarEstoque(data)
        validarPrecos(data)

        let categoria = await CategoryRepository.getById(data.categoria_id);
        
        if (!categoria){
            throw new Error("Categoria não existe")
        }

        if(categoria.status === 0){
            throw new Error("Não é possivel cadastrar produto em categoria desativada")
        } 

        if(data.destaque){
            let destaques = await ProductRepository.countDestaques();

            if(destaques >= 5){
                throw new Error("Limite de produtos em destaque atingido")
            }
        }

        //Model -> Cuida da estrutura dos dados
        const produto = new Product(data);

        //Repository -> Cuida do banco (insert,update,select)
        return await ProductRepository.createProduct(produto);
    }

    async atualizar(id, data) {
        if (!id) {
            throw new Error("ID do produto é obrigatório!")
        }

        const produtoAtual = await ProductRepository.getById(id);

        if(!produtoAtual){
            throw new Error("Produto não encontrado!")
        }

        if(data.categoria_id){
            const categoria = await CategoryRepository.getById(data.categoria_id)

            if(!categoria || categoria.status === 0){
                throw new Error("Categoria inválida ou desativada!")
            }
        }

        validarCamposObrigatorios(data);
        validarPrecos(data);
        validarEstoque(data);

        if(data.destaque && !produtoAtual.destaque){
            let destaques = await ProductRepository.countDestaques();

            if(destaques >= 5){
                throw new Error("Limite de produtos em destaque atingido")
        }
        }
        //Model -> Cuida da estrutura dos dados
        const produto = new Product(data);

        //Repository -> Cuida do banco (insert,update,select)
        return await ProductRepository.updateProduct(id, produto)
    }


    async deletar(id) {
        if (!id) {
            throw new Error("ID do produto é obrigatório!")
        }

        const TotalIds = await ProductRepository.countByProduto(id)
    
        if(TotalIds === 0) {
            throw new Error(`Produto com id ${id} não existe`)
        }
        return await ProductRepository.deleteProduct(id);
        }
    }


export default new ProductService();