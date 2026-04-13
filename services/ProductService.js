import Produto from "../models/ProductModel.js"
import ProdutoRepository from "../repositories/ProductRepository.js"
import Categoria from "../models/CategoryModel.js"
import{ validarCamposObrigatorios, validarPreco, validarEstoque} from "../validators/product.validator.js"

class ProdutoService{ 
    async listar(){ 
        return await ProdutoRepository.getALL()
    }

    async criarProduto(data){ 

         let categoria = await Categoria.getById(data.categoria_id)
      
        validarCamposObrigatorios(data)

        validarPreco(data)

        validarEstoque(data)

        if (!categoria){ 
            throw new Error("Categoria não existe!")
        }

        if (categoria.status === 0){ 
            throw new Error ("Não é possivel cadastrar produto em categoria desativada!")
        }

        if (data.destaque){ 
           const totalDestaque = await ProdutoRepository.countDestaques()

           if (totalDestaque >= 5){ 
            throw new Error ("Limite de produtos em destaque foi atingido!")
           }
        }

        const produto = new Produto(data)

        return await ProdutoRepository.creatProduct(produto)
    }

    async atualizar(id, data){ 
        if (!id){ 
            throw new Error ("ID do produto é obrigatorio")
        }

        const produtoAtual = await ProdutoRepository.getById(id);

        if (!produtoAtual) {
            throw new Error("Produto não encontrado!")
        }      
        
        validarCamposObrigatorios(data)
        validarPreco(data)
        validarEstoque(data)

        if(data.destaque && !produtoAtual.destaque){ 
            const totalDestaque = await ProdutoRepository.countDestaques()

             if (totalDestaque >= 5){ 
                throw new Error ("Limite de produtos em destaque foi atingido!")
           }
        }

        if(data.categoria_id){ 
            const categoria = await Categoria.getById(data.categoria_id)

            if(!categoria || categoria.status === 0){ 
                throw new Error("Categoria invalida ou dessativada!")
            }
        }

         const produto = new Produto(data)

        return await ProdutoRepository.updateProduct(id, produto)
    }

    async deletar(id){ 
        if (!id){ 
            throw new Error ("ID do produto é obrigatório")
        }

        return await ProdutoRepository.deleteProduct(id)
    }
}

export default new ProdutoService()