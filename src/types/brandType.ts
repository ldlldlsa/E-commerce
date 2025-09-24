export interface mainBrandType {
  results: number
  metadata: Metadata
  data: brandData[]
}

export interface Metadata {
  currentPage: number
  numberOfPages: number
  limit: number
  nextPage: number
}

export interface brandData {
  _id: string
  name: string
  slug: string
  image: string
  createdAt: string
  updatedAt: string
}
