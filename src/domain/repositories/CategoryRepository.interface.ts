import { Category } from '../entities/Category';

export interface CreateCategoryData {
  name: string;
  description?: string | null;
}

export interface UpdateCategoryData {
  name?: string;
  description?: string | null;
  active?: boolean;
}

export interface ICategoryRepository {
  delete(id: string): Promise<void>;

  create(data: CreateCategoryData): Promise<Category>;

  findAll(includeInactive?: boolean): Promise<Category[]>;

  findById(id: string): Promise<Category | null>;

  findByName(name: string): Promise<Category | null>;

  update(id: string, data: UpdateCategoryData): Promise<Category | null>;

  deactivate(id: string): Promise<void>;
}
