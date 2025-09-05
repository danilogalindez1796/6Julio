import Router from "@adonisjs/core/services/router";
import ProductosController from "#controllers/productos_controller";

const producto = new ProductosController()

Router.post('/crearProducto', producto.crearProducto)
Router.get('/listarProducto', producto.listarProductos)
Router.get('/producto/:id', producto.productoPorId)
Router.put('/actualizarProducto/:id', producto.actualizarProducto)
Router.delete('/eliminarProducto/:id', producto.eliminarProducto)
