import { mapsDirectionsUrl, mapsEmbedUrl, mapsPlaceUrl, site } from '../data/site'

export default function MapPanel({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`map ${compact ? 'map--compact' : ''}`}>
      <div className="map__frame">
        <iframe
          title={`Map showing ${site.name} at ${site.address}`}
          src={mapsEmbedUrl}
          loading="eager"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
        <div className="map__pin">
          <span className="map__dot" aria-hidden="true" />
          {site.short} · Basic Mall
        </div>
      </div>
      <div className="map__side">
        <p className="map__label">Find us</p>
        <p className="map__addr">
          Basic Mall
          <br />
          Nakuru, Kenya
        </p>
        <dl className="map__facts">
          <div>
            <dt>Hours</dt>
            <dd>8:00 AM – 12:00 AM daily</dd>
          </div>
          <div>
            <dt>Phone</dt>
            <dd>
              <a href={`tel:+${site.phoneIntl}`}>{site.phoneDisplay}</a>
            </dd>
          </div>
        </dl>
        <div className="map__actions">
          <a className="btn btn--sm btn--champ" href={mapsDirectionsUrl} target="_blank" rel="noreferrer">
            Get directions
          </a>
          <a className="btn btn--sm btn--ghost" href={mapsPlaceUrl} target="_blank" rel="noreferrer">
            Open in Google Maps
          </a>
        </div>
      </div>
    </div>
  )
}
