import { useState } from 'react'
import { PRODUCTS } from './data/products'
import { getLineTotal } from './utils/pricing'
import useLocalStorage from './hooks/useLocalStorage'

function toQuantity(raw) {
  return Math.max(0, Math.floor(Number(raw)) || 0)
}

function formatPeso(amount) {
  return `₱${amount.toFixed(2)}`
}

export default function App() {
  const [quantities, setQuantities] = useState({})
  const [savedQuotes, setSavedQuotes] = useLocalStorage('savedQuotes', [])

  function handleQuantityChange(productId, value) {
    setQuantities((prev) => ({ ...prev, [productId]: value }))
  }

  const lines = PRODUCTS.map((product) => {
    const quantity = toQuantity(quantities[product.id])
    return { ...product, quantity, total: getLineTotal(product.price, quantity) }
  })

  const grandTotal = lines.reduce((sum, line) => sum + line.total, 0)
  const chosenLines = lines.filter((line) => line.quantity > 0)

  function handleSaveQuote() {
    if (chosenLines.length === 0) return

    const quote = {
      id: crypto.randomUUID(),
      savedAt: new Date().toISOString(),
      lines: chosenLines.map(({ name, price, quantity, total }) => ({
        name,
        price,
        quantity,
        total,
      })),
      total: grandTotal,
    }

    setSavedQuotes((prev) => [quote, ...prev])
    setQuantities({})
  }

  return (
    <main>
      <h1>Quote Calculator</h1>

      <table>
        <thead>
          <tr>
            <th>Product</th>
            <th>Price</th>
            <th>Quantity</th>
            <th>Line Total</th>
          </tr>
        </thead>
        <tbody>
          {lines.map((line) => (
            <tr key={line.id}>
              <td>{line.name}</td>
              <td>{formatPeso(line.price)}</td>
              <td>
                <input
                  type="number"
                  min="0"
                  value={quantities[line.id] ?? ''}
                  onChange={(e) => handleQuantityChange(line.id, e.target.value)}
                />  
              </td>
              <td>
                {formatPeso(line.total)}
                {line.quantity >= 100 && ' (10% off)'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2>Total: {formatPeso(grandTotal)}</h2>
      <button onClick={handleSaveQuote} disabled={chosenLines.length === 0}>
        Save quote
      </button>

      <h2>Saved quotes</h2>
      {savedQuotes.length === 0 ? (
        <p>No saved quotes yet.</p>
      ) : (
        <ul>
          {savedQuotes.map((quote) => (
            <li key={quote.id}>
              <strong>{new Date(quote.savedAt).toLocaleString()}</strong>
              {' - '}
              {formatPeso(quote.total)}
              <ul>
                {quote.lines.map((line) => (
                  <li key={line.name}>
                    {line.name} x {line.quantity} = {formatPeso(line.total)}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}