/**
 * Read-only display of a saved ring profile (used on /find).
 */
export default function RingProfile({ data }) {
  const summary = buildSummary(data)

  return (
    <div className="space-y-8">
      {/* Summary banner */}
      {summary && (
        <div className="bg-gold-50 border border-gold-200 rounded-2xl px-5 py-4 text-gold-800 text-sm leading-relaxed italic">
          {summary}
        </div>
      )}

      {/* Ring size — hero */}
      <div className="text-center py-6 border border-gold-200 rounded-2xl bg-gradient-to-b from-gold-50 to-white">
        <p className="text-xs uppercase tracking-widest text-gray-400 mb-1">Ring Size</p>
        <p className="text-5xl font-serif font-bold text-gold-600">{data.ringSize}</p>
      </div>

      {/* Images */}
      {data.images?.length > 0 && (
        <section>
          <p className="section-label">Inspiration images</p>
          <div className="grid grid-cols-2 gap-3">
            {data.images.map((url, i) => (
              <a key={i} href={url} target="_blank" rel="noopener noreferrer">
                <div className="rounded-2xl overflow-hidden aspect-square bg-gray-100">
                  <img
                    src={url}
                    alt={`ring inspiration ${i + 1}`}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
              </a>
            ))}
          </div>
        </section>
      )}

      {/* Preferences grid */}
      <section className="space-y-5">
        <p className="section-label">Preferences</p>

        <PreferenceRow label="Metal">
          {data.metal?.map((m) => <Tag key={m}>{m}</Tag>)}
        </PreferenceRow>

        <PreferenceRow label="Diamond Type">
          <Tag>{data.diamondType}</Tag>
        </PreferenceRow>

        <PreferenceRow label="Diamond Shape">
          <Tag>{data.diamondShape}</Tag>
        </PreferenceRow>

        <PreferenceRow label="Style">
          {data.style?.map((s) => <Tag key={s}>{s}</Tag>)}
        </PreferenceRow>
      </section>

      {/* Notes */}
      {data.notes && (
        <section>
          <p className="section-label">Her notes</p>
          <div className="bg-gray-50 rounded-2xl px-5 py-4 text-gray-700 text-sm leading-relaxed whitespace-pre-wrap">
            {data.notes}
          </div>
        </section>
      )}
    </div>
  )
}

function PreferenceRow({ label, children }) {
  return (
    <div>
      <p className="text-xs text-gray-400 mb-1.5 font-medium">{label}</p>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  )
}

function Tag({ children }) {
  return (
    <span className="tag">{children}</span>
  )
}

function buildSummary(data) {
  const parts = []
  if (data.diamondShape)   parts.push(`${data.diamondShape.toLowerCase()} diamonds`)
  if (data.metal?.length)  parts.push(data.metal.join(' or ').toLowerCase())
  if (data.ringSize)       parts.push(`size ${data.ringSize}`)
  if (data.style?.length)  parts.push(`${data.style[0].toLowerCase()} design`)
  if (!parts.length) return null
  return `She prefers ${parts.join(', ')}.`
}
