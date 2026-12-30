import { Link } from 'react-router-dom'
import { money } from '../data/menu'
import type { MenuItem } from '../data/menu'
import SmartImage from './SmartImage'
import OrderButton from './OrderButton'

export default function MenuCard({ item, tall = false }: { item: MenuItem; tall?: boolean }) {
  return (
    <article className={`mcard ${tall ? 'mcard--tall' : ''} ${!item.available ? 'is-out' : ''}`}>
      <Link to="/order" className="mcard__media" aria-label={`${item.name} — order online`}>
        <SmartImage src={item.image} alt={item.name} ratio="4 / 5" />
        <span className={`mcard__status ${item.available ? 'is-on' : ''}`}>
          {item.available ? 'Available' : 'Sold out'}
        </span>
        {item.badge && <span className="mcard__sample">{item.badge}</span>}
      </Link>
      <div className="mcard__body">
        <div className="mcard__row">
          <h3 className="mcard__name">{item.name}</h3>
          <p className="mcard__price">{money(item.price)}</p>
        </div>
        <p className="mcard__desc">{item.description}</p>
        {item.ingredients && <p className="mcard__ing">{item.ingredients}</p>}
        <OrderButton item={item} />
      </div>
    </article>
  )
}
