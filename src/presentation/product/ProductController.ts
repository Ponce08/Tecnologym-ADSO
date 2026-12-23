import { Request, Response } from 'express';
import { CreateProduct } from '../../application/uses-cases/product/CreateProduct';
import { GetProducts } from '../../application/uses-cases/product/GetProducts';
import { GetProductById } from '../../application/uses-cases/product/GetProductById';
import { UpdateProduct } from '../../application/uses-cases/product/UpdateProduct';
import { DeleteProduct } from '../../application/uses-cases/product/DeleteProduct';

export class ProductController {
  constructor(
    private readonly createProduct: CreateProduct,
    private readonly getProducts: GetProducts,
    private readonly getProductById: GetProductById,
    private readonly updateProduct: UpdateProduct,
    private readonly deleteProduct: DeleteProduct,
  ) {}

  create = async (req: Request, res: Response): Promise<void> => {
    const product = await this.createProduct.execute(req.body);

    res.status(201).json({
      message: 'Producto creado correctamente',
      success: true,
      data: product,
    });
  };

  findAll = async (req: Request, res: Response): Promise<void> => {
    const products = await this.getProducts.execute(req.query);

    res.status(200).json({
      message:
        products.data.length > 0
          ? 'Productos obtenidos correctamente'
          : 'No se encontraron productos',
      success: true,
      data: products,
    });
  };

  findById = async (req: Request, res: Response): Promise<void> => {
    const id = req.params.id;

    const product = await this.getProductById.execute(String(id));

    res.status(200).json({
      message: 'Producto obtenido correctamente',
      success: true,
      data: product,
    });
  };

  update = async (req: Request, res: Response): Promise<void> => {
    const id = req.params.id;

    const product = await this.updateProduct.execute(String(id), req.body);

    res.status(200).json({
      message: 'Producto actualizado correctamente',
      success: true,
      data: product,
    });
  };

  delete = async (req: Request, res: Response): Promise<void> => {
    const id = req.params.id;

    await this.deleteProduct.execute(String(id));

    res.status(200).json({
      success: true,
      message: 'Producto eliminado correctamente',
    });
  };
}
