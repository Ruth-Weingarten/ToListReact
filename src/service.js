import axios from 'axios';

axios.defaults.baseURL = process.env.REACT_APP_API_URL
axios.interceptors.response.use(
  response => response,
  error => {
    console.error('API error:', error.response?.status, error.message)

    if (error.response?.status === 401 && window.location.pathname !== '/login') {
      localStorage.removeItem('token')
      window.location.href = '/login'
      return new Promise(() => { })
    }

    return Promise.reject(error)
  }
)
axios.interceptors.request.use(config => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export default {
  getTasks: async () => {
    const result = await axios.get(`/items`)
    return result.data;
  },

  addTask: async (name) => {
    console.log('addTask', name)
    const result = await axios.post(`/items`, { name, isComplete: false })
    return result.data;
  },
  register: async (username, password) => {
    const result = await axios.post(`/register`, { username, password })
    return result.data;
  },
  login: async (username, password) => {
    const result = await axios.post(`/login`, { username, password })
    localStorage.setItem('token', result.data.token)
    return result.data;
  },
  setCompleted: async (id, isComplete) => {
    const result = await axios.put(`/items/${id}`, { isComplete })
    return result.data;
  },

  deleteTask: async (id) => {
    await axios.delete(`/items/${id}`)
    console.log('deleteTask')
  }

};
