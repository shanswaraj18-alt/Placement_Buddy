import axios from 'axios'

const API_BASE_URL =
  'https://taqhv0he23.execute-api.ap-southeast-2.amazonaws.com/default/placement-buddy-api'

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
})

export const chatAPI = {
  sendQuery: async (message) => {
    const data = await apiClient.post('/', {
      question: message,
    })

    const results = data.results || []

    return {
      success: data.success,
      response: results
        .map(item => item.content)
        .filter(Boolean)
        .join('\n\n'),
      sources: results,
      results,
    }
  },
}

apiClient.interceptors.response.use(
  response => response.data,
  error => {
    console.error('API Error:', error.response?.data || error.message)
    return Promise.reject(error)
  }
)

export default apiClient