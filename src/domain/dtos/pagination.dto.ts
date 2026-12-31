
export class PaginationDto {
  private constructor(
    public readonly page: number,
    public readonly limit: number,
  ) {}

  static create(page: number = 1, limit: number = 10): [string | undefined, PaginationDto?] {
    if (!Number.isInteger(page) || !Number.isInteger(limit)) {
      return ['Page and limit must be integers'];
    }

    if (page <= 0) {
      return ['El parámetro "page" debe ser un número entero mayor o igual a 1'];
    }

    if (limit <= 0 || limit > 100) {
      return ['El parámetro "limit" debe ser un número entero entre 1 y 100'];
    }

    return [undefined, new PaginationDto(page, limit)];
  }
}