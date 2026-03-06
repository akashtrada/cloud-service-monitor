export interface PaginateOptions
{
  page: number;
  pageSize: number;
}

export function paginate<T>(items: T[], {page, pageSize}: PaginateOptions)
{
  const total = items.length;
  const totalPages = Math.ceil(total / pageSize);
  const start = (page - 1) * pageSize;
  const data = items.slice(start, start + pageSize);

  return {
    data,
    meta: {total, page, pageSize, totalPages}
  };
}