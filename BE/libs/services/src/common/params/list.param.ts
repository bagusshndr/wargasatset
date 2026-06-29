export interface ListParam {
  page?: string | number;
  limit?: string | number;
  search?: string;
  [key: string]: unknown;
}

