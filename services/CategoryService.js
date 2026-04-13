import Categoria from "../models/CategoryModel.js"
import Produto from "../models/ProductModel.js"
import CategoryRepository from "../repositories/CategoryRepository.js"
import ProdutoRepository from "../repositories/ProductRepository.js"

class categoriaService{ 
    async desativar(id) { 
        if(!id || isNaN(id)){ 
            throw new Error ("ID da categoria é obrigatorio!")
        }

        const categoria = Categoria.getById(id)

        await categoria.updateStatus(id, 0)

        await ProdutoRepository.desativarPorCategoria(id)

        return {message: "Categoria e produtos desativados com sucesso!"}
    }

    async delete(id){ 
        const totalProdutos = await ProdutoRepository.countByCategoria(id)

        if(totalProdutos > 0){ 
            throw new Error("Não é possivel excluir categoria com produtos vinculados")

        }
         return await CategoryRepository.deleteCategory(id)
    }

     async getAllCategory() {

        return CategoryRepository.getAllCategory()

    }

    async creatCategory(data){ 
        const categoria = new Categoria(data)

        return CategoryRepository.creatCategory(categoria)
    }

    async updateCategory(id, data) {
        const categoria = new Categoria(data)

        return CategoryRepository.updateCategory(id, categoria)
    }

    //  async deletar(id){ 
    //         if (!id){ 
    //             throw new Error ("ID da categoria é obrigatório")
    //         }
    
    //         return await CategoryRepository.deleteCategory(id)
    //  }

   
}

export default new categoriaService()