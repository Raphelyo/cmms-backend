export type PageQuery = { page?: number; limit?: number; sort?: string; order?: 'ASC'|'DESC' };
export function normalizePageQuery(q: PageQuery) {
  const page = Math.max(1, Number(q.page || 1));
  const limit = Math.min(100, Math.max(1, Number(q.limit || 20)));
  const sort = q.sort || 'criadoEm';
  const order = (q.order || 'DESC') as 'ASC'|'DESC';
  return { page, limit, sort, order };
}
export function pageMeta(total: number, page: number, limit: number) {
  const totalPages = Math.ceil(total / limit) || 1;
  return { total, page, limit, totalPages, hasNext: page < totalPages };
}
