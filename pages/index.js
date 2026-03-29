import Link from 'next/link'
import Layout from '../components/Layout'

export default function Home() {
  return (
    <Layout title="RingMatch">
      <div className="max-w-2xl mx-auto px-4 py-20 text-center space-y-10">

        {/* Hero */}
        <div className="space-y-4">
          <div className="text-5xl mb-2">💍</div>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-gray-900 leading-tight">
            Find the Perfect<br />Engagement Ring
          </h1>
          <p className="text-gray-500 text-lg max-w-md mx-auto leading-relaxed">
            She saves her dream ring. He finds it — without ruining the surprise.
          </p>
        </div>

        {/* CTA cards */}
        <div className="grid sm:grid-cols-2 gap-4 text-left">
          <Link href="/create" className="group block bg-white border border-gray-200 hover:border-gold-300 hover:shadow-md rounded-2xl p-6 transition-all duration-200">
            <div className="text-2xl mb-3">✨</div>
            <h2 className="font-semibold text-gray-900 mb-1 group-hover:text-gold-700 transition-colors">Save Your Dream Ring</h2>
            <p className="text-sm text-gray-500">Tell us exactly what you love — size, style, metal, and more.</p>
            <p className="mt-4 text-sm text-gold-600 font-medium">Get started →</p>
          </Link>

          <Link href="/find" className="group block bg-white border border-gray-200 hover:border-gold-300 hover:shadow-md rounded-2xl p-6 transition-all duration-200">
            <div className="text-2xl mb-3">🔍</div>
            <h2 className="font-semibold text-gray-900 mb-1 group-hover:text-gold-700 transition-colors">Find Her Preferences</h2>
            <p className="text-sm text-gray-500">Enter her ID to discover exactly what she has in mind.</p>
            <p className="mt-4 text-sm text-gold-600 font-medium">Search now →</p>
          </Link>
        </div>

        {/* Tagline */}
        <p className="text-xs text-gray-400 tracking-wide">
          Private &bull; Simple &bull; No account needed
        </p>
      </div>
    </Layout>
  )
}
