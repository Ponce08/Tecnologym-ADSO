import { Request, Response } from 'express';

import { CreateCategory } from '../../application/uses-cases/categories/CreateCategory';
import { GetCategories } from '../../application/uses-cases/categories/GetCategories';
import { GetCategoryById } from '../../application/uses-cases/categories/GetCategoryById';
import { UpdateCategory } from '../../application/uses-cases/categories/UpdateCategory';
import { DeleteCategory } from '../../application/uses-cases/categories/DeleteCategory';

export class CategoryController {
  constructor(
    private readonly createCategory: CreateCategory,
    private readonly getCategories: GetCategories,
    private readonly getCategoryById: GetCategoryById,
    private readonly updateCategory: UpdateCategory,
    private readonly deleteCategory: DeleteCategory,
  ) {}

  create = async (req: Request, res: Response): Promise<void> => {
    const category = await this.createCategory.execute(req.body);

    res.status(201).json({
      message: 'Categoría creada correctamente',
      success: true,
      data: category,
    });
  };

  getAll = async (_req: Request, res: Response): Promise<void> => {
    const categories = await this.getCategories.execute();

    res.status(200).json({
      message: 'Categorías obtenidas correctamente',
      success: true,
      data: categories,
    });
  };

  getById = async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;

    const category = await this.getCategoryById.execute(String(id));

    res.status(200).json({
      message: 'Categoría obtenida correctamente',
      success: true,
      data: category,
    });
  };

  update = async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;

    const category = await this.updateCategory.execute(String(id), req.body);

    res.status(200).json({
      message: 'Categoría actualizada correctamente',
      success: true,
      data: category,
    });
  };

  delete = async (req: Request, res: Response): Promise<void> => {
    const { id } = req.params;

    await this.deleteCategory.execute(String(id));

    res.status(200).json({
      message: 'Categoría eliminada correctamente',
      success: true,
    });
  };
}
