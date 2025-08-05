const API_URL = process.env.NEXT_PUBLIC_API_URL

export class ApiClient {
  static async get(endpoint: string) {
    try {
      const response = await fetch(`${API_URL}${endpoint}`)
      if (!response.ok) {
        throw new Error(`API Error: ${response.statusText}`)
      }
      const data = await response.json()
      return data.data // Access the data property from the API response
    } catch (error) {
      console.error(`API Error (GET ${endpoint}):`, error)
      throw error
    }
  }

  static async post(endpoint: string, data: any) {
    try {
      const response = await fetch(`${API_URL}${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })
      if (!response.ok) {
        throw new Error(`API Error: ${response.statusText}`)
      }
      const responseData = await response.json()
      return responseData.data
    } catch (error) {
      console.error(`API Error (POST ${endpoint}):`, error)
      throw error
    }
  }

  static async delete(endpoint: string) {
    const response = await fetch(`${API_URL}${endpoint}`, {
      method: 'DELETE',
    })
    if (!response.ok) {
      throw new Error(`API Error: ${response.statusText}`)
    }
    return response.json()
  }
}