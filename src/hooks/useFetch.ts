import { useEffect, useState } from 'react'

export const useFetch = <T>(url: string) => {
  const [data, setData] = useState<T | null>(null)

  useEffect(() => {
    const fetchData = async () => {
      const response = await fetch(url)
      const json: T = await response.json()

      setData(json)
    }

    fetchData()
  }, [url])

  return { data }
}