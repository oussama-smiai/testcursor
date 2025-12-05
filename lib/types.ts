export interface Property {
  id: string
  name: string
  type: string
  location: string
  rating: number
  reviewScore: string
  reviews: number
  pricePerNight: number
  images: string[]
  amenities: string[]
  description: string
  discount?: number
  taxes: boolean
  guestReviews: Review[]
}

export interface Review {
  author: string
  rating: number
  date: string
  comment: string
}
