import { Injectable } from '@nestjs/common';
import { Product } from './entities/product.entity';

/**
 * El decorador @Injectable() indica que esta clase puede ser inyectada
 * en otros componentes (como controladores) mediante el sistema de
 * inyección de dependencias de NestJS.
 */
@Injectable()
export class ProductsService {
  /**
   * Almacén de productos en memoria.
   * Al ser privado, solo esta clase puede modificarlo.
   * Simula una base de datos mientras el servidor está activo.
   */
  private products: Product[] = [];

  /**
   * Contador para asignar IDs autoincrementales a cada nuevo producto.
   */
  private currentId = 1;

  /**
   * Devuelve todos los productos existentes.
   * En una implementación real con TypeORM, llamaríamos a un repositorio.
   * @returns Lista completa de productos
   */
  findAll(name?:string): Product[] {
    if(!name){
      return this.products;
    }
      // Si se envía, filtramos aquellos cuyo nombre contenga el texto (insensible a mayúsculas/minúsculas)
    return this.products.filter(product =>
      product.name.toLowerCase().includes(name.toLowerCase())
    );
  }

  /**
   * Busca un producto por su ID.
   * Si no lo encuentra, lanza un error (más adelante usaremos NotFoundException).
   * @param id Identificador numérico del producto
   * @returns El producto encontrado
   */
  findOne(id: number): Product {
    const product = this.products.find(p => p.id === id);
    if (!product) {
      // Error genérico, en el día 2 lo cambiaremos por una excepción de Nest
      throw new Error(`Producto con id ${id} no encontrado`);
    }
    return product;
  }

  /**
   * Crea un nuevo producto a partir de los datos recibidos (DTO).
   * Genera un ID autoincremental y lo guarda en el array.
   * @param createProductDto Datos del producto (sin ID)
   * @returns El producto recién creado (con su ID asignado)
   */
  create(createProductDto: { name: string; price: number; description?: string }): Product {
    const product: Product = {
      id: this.currentId++,   // Asigna el ID actual y luego incrementa el contador
      ...createProductDto,    // Copia las propiedades name, price y description (si existe)
    };
    this.products.push(product);
    return product;
  }

  /**
   * Actualiza un producto existente.
   * Solo modifica los campos que vienen en el DTO (gracias a Object.assign).
   * Si el producto no existe, el método findOne lanzará un error.
   * @param id ID del producto a actualizar
   * @param updateProductDto Campos a modificar (todos opcionales)
   * @returns El producto actualizado
   */
  update(
    id: number,
    updateProductDto: Partial<{ name: string; price: number; description?: string }>
  ): Product {
    // Busca el producto; si no existe lanza error
    const product = this.findOne(id);
    // Mezcla las propiedades nuevas sobre el objeto existente
    Object.assign(product, updateProductDto);
    return product;
  }

  /**
   * Elimina un producto del array por su ID.
   * Si no existe, lanza un error.
   * @param id ID del producto a eliminar
   */
  remove(id: number): void {
    const index = this.products.findIndex(p => p.id === id);
    if (index === -1) {
      throw new Error(`Producto con id ${id} no encontrado`);
    }
    // Elimina 1 elemento desde la posición 'index'
    this.products.splice(index, 1);
  }
}