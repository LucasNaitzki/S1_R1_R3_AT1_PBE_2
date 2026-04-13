import Categoria from '../services/CategoryService.js'

class CategoryController{ 
  async  index(req, res) {
  try {
    const categoria = await Categoria.getAllCategory();
    return res.json(categoria);
  } catch (error) {
    console.log(error);
    return res.status(500).json({ error: "Erro ao buscar categoria"})
  }
}

  async store(req, res) {
    try {
      const categoria = req.body

      await Categoria.creatCategory(categoria)
      res.status(201).json({message: "Nova categoria cadastrada com sucesso!"})

    } catch (error){
      res.status(500).json({error: "Erro ao criar categoria"})
    }
  } 

  async update(req, res) { 
    try{ 
      const {id} = req.params
      const categoria = req.body

      await Categoria.updateCategory(id, categoria)
      res.status(201).json({message: "categoria atualizada com sucesso!"})

    } catch (error){
      res.json({error: "Erro ao atualizar categoria!"})
    }
  }

  async destroy(req, res) {
    try{
      const {id} = req.params

      await Categoria.delete(id)
      res.status(201).json({message: "Categoria removido com sucesso!"})

    } catch (error) { 
      res.json({message: "Erro ao remover categoria!"})
    }
  }
}


export default new CategoryController()