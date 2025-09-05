import Producto from "#models/producto";

export class ProductoService {
   async crearProducto(datos) {
        return await Producto.create(datos)
    }
    async listarProducto() {
        return await Producto.query()
    }
    async buscarIdProducto (id:number){
        return await Producto.query().where('id',id)
    }
    async actualizarProducto(id: number, datos) {
         await Producto.query().where('id', id).update(datos)
         return await Producto.find(id)
    }
     async eliminarProducto (id: number){
        const encontrado=await Producto.find(id)
       if (encontrado) {
        await encontrado.delete()
        return "eliminado"
       }
       else{
        return "no eliminado"
       }
    }
}