import { useCart } from '../lib/cart'
import type { MenuItem } from '../data/menu'

export default function OrderButton({
  item,
  variant = 'line',
  label = 'Add to order',
}: {
  item: MenuItem
  variant?: 'line' | 'solid'
  label?: string
}) {
  const { add, lastAdded } = useCart()
  const added = lastAdded === item.id
  const disabled = !item.available

  return (
    <button
      type="button"
      className={`add ${variant === 'solid' ? 'add--solid' : ''} ${added ? 'is-added' : ''}`}
      onClick={() => add(item.id)}
      disabled={disabled}
      aria-label={disabled ? `${item.name} is sold out` : `${label}: ${item.name}`}
    >
      <span>{disabled ? 'Sold out' : added ? 'Added' : label}</span>
      <span className="add__icon" aria-hidden="true">
        {disabled ? '—' : added ? '✓' : '+'}
      </span>
    </button>
  )
}
