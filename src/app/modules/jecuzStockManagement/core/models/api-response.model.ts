export interface ApiMessage {
  code: string;
  text: string;
  type: 'SUCCESS' | 'ERROR' | 'WARNING' | 'INFO' | string;
  field?: string;
  value?: string;
  timestamp?: string;
}

export interface ApiMetadata {
  totalElements?: number;
  totalPages?: number;
  currentPage?: number;
  pageSize?: number;
  executionTime?: number;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  messages?: ApiMessage[];
  metadata?: ApiMetadata;
  timestamp?: string;
}

export interface PageSort {
  empty?: boolean;
  sorted?: boolean;
  unsorted?: boolean;
}

export interface PageableObject {
  offset?: number;
  pageNumber?: number;
  pageSize?: number;
  paged?: boolean;
  unpaged?: boolean;
  sort?: PageSort;
}

export interface PageResponse<T> {
  content: T[];
  totalPages: number;
  totalElements: number;
  size: number;
  number: number;
  first?: boolean;
  last?: boolean;
  numberOfElements?: number;
  empty?: boolean;
  sort?: PageSort;
  pageable?: PageableObject;
}

export interface PageRequestParams {
  page?: number;
  size?: number;
  sort?: string | string[];
  [key: string]: any;
}
