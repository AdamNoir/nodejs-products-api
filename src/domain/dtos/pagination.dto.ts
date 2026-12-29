export interface PaginationQuery {
  page?: number;
  limit?: number;
}

export class PaginationDto {
  private constructor(
    public readonly page: number,
    public readonly limit: number,
    public readonly skip: number,
    public readonly take: number,
  ) {}

  static create(query: PaginationQuery): [string | undefined, PaginationDto?] {
    const rawPage = query.page ?? 1;
    const rawLimit = query.limit ?? 10;


    const page = Number(rawPage);
    const limit = Number(rawLimit);

    if (!Number.isInteger(page) || page < 1) {
      return ['El parámetro "page" debe ser un número entero mayor o igual a 1'];
    }

    if (!Number.isInteger(limit) || limit < 1 || limit > 100) {
      return ['El parámetro "limit" debe ser un número entero entre 1 y 100'];
    }

    const skip = (page - 1) * limit;
    const take = limit;

    return [undefined, new PaginationDto(page, limit, skip, take)];
  }
}