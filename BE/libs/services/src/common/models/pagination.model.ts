export interface PaginationMetaModel {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface PaginatedModel<TItem> {
  items: TItem[];
  meta: PaginationMetaModel;
}

