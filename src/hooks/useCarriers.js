import { useCallback, useState } from 'react'
import { fetchCarriers } from '../services/carriers'

const useCarriers = () => {
  const [carriers, setCarriers] = useState([])
  const [error, setError] = useState('')

  const loadCarriers = useCallback(async ({ from, to }) => {
    setError('')
    try {
      const result = await fetchCarriers({ from, to })
      setCarriers(result)
      return true
    } catch (err) {
      setError(err?.message || 'Backend request failed.')
      return false
    }
  }, [])

  return { carriers, error, loadCarriers }
}

export default useCarriers
