import { ProductoService } from "#services/producto_service";

const productosService= new ProductoService()

export default class ProductosController {
     async crearProducto({ request, response }) {
    try {
      const datos = request.body()
      const nuevo = await productosService.crearProducto(datos)
      return response.json({ msj: 'Producto creado correctamente', producto: nuevo })
    } catch (error) {
      return response.json({ error: error.message })
    }
  }

  // Listar productos
  async listarProductos({ request, response }) {
    try {
      const productos = await productosService.listarProducto()
      return response.json({ datos: productos })
    } catch (error) {
      return response.json({ error: 'Error al listar los productos' })
    }
  }

  // Buscar producto por ID
  async productoPorId({ params, request, response }) {
    try {
      const id = params.id
      const producto = await productosService.buscarIdProducto(id)
      return response.json({ datos: producto })
    } catch (error) {
      return response.json({ error: 'Error al buscar el producto' })
    }
  }
  async actualizarProducto({ params, request, response }) {
  try {
    const id = params.id
    const datos = request.body()

    const productoActualizado = await productosService.actualizarProducto(id, datos)

    return response.json({ msj: 'Producto actualizado correctamente', datos: productoActualizado })
  } catch (error) {
    return response.json({ error: error.message })
  }
}
async eliminarProducto({ params, request, response }) {
  try {
    const id = params.id
    const resultado = await productosService.eliminarProducto(id)
    return response.json({ msj: resultado })
  } catch (error) {
    return response.json({ error: error.message })
  }
}
}