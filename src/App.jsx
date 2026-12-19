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
    <main className="app">
      <header className="app-header">
        <h1>
          <span className="title-dark">Quote</span>{' '}
          <span className="title-light">Calculator</span>
        </h1>
        <p>Pick products and quantities, see a running total, and save quotes.</p>
      </header>

      <div className="layout">
        <section className="table-card">
          <table>
            <thead>
              <tr>
                <th>Products</th>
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
                      placeholder="0"
                      aria-label={`Quantity for ${line.name}`}
                      value={quantities[line.id] ?? ''}
                      onChange={(e) => handleQuantityChange(line.id, e.target.value)}
                    />
                  </td>
                  <td>
                    {formatPeso(line.total)}
                    {line.quantity >= 100 && <small className="discount">10% off</small>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <aside className="saved-panel">
          <div className="saved-inner">
          <h2>Saved Quotes</h2>
            <div className="saved-body">
              {savedQuotes.length === 0 ? (
                <p className="empty">No saved quotes yet.</p>
              ) : (
                <ul className="saved-list">
                  {savedQuotes.map((quote) => (
                    <li key={quote.id}>
                      <strong>{new Date(quote.savedAt).toLocaleString()}</strong>
                      <span className="saved-total">{formatPeso(quote.total)}</span>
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
            </div>
          </div>
        </aside>
      </div>

      <footer className="app-footer">
        <h2 className="total">
          Total: <span>{formatPeso(grandTotal)}</span>
        </h2>
        <button onClick={handleSaveQuote} disabled={chosenLines.length === 0}>
          Save Quote
        </button>
      </footer>
    </main>
  )
}