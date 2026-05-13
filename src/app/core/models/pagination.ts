export type Pagination<T> = {
    // page: number;
    // pageSize: number;
    // totalItems: number;
    // totalPages: number;
    // hasNextPage: boolean;
    // hasPreviousPage: boolean;
    // nextPage?: number;
    // previousPage?: number;
    // items: any[];
    pageIndex: number;
    pageSize: number;
    count: number;
    result:T[]
}