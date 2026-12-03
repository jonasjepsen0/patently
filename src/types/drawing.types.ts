export type Drawing = {
  _id: string,
  name: string,
  image: string
}

export type DrawingsResponse = {
  result: Drawing[]
}