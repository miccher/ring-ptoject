import Head from 'next/head'
import Link from 'next/link'

export default function Layout({ children, title = 'RingMatch' }) {
  return (
    <>
      <Head>
        <title>{title} — Find the Perfect Engagement Ring</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content="Save your dream ring. Let him find it." />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen flex flex-col">
        {/* Header */}
        <header className="border-b border-gray-100">
          <div className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-between">
            <Link href="/" className="font-serif text-xl text-gray-900 tracking-wide hover:text-gold-600 transition-colors">
              RingMatch
            </Link>
            <nav className="flex gap-4 text-sm text-gray-500">
              <Link href="/create" className="hover:text-gold-600 transition-colors">Save Preferences</Link>
              <Link href="/find"   className="hover:text-gold-600 transition-colors">Find a Ring</Link>
            </nav>
          </div>
        </header>

        {/* Main */}
        <main className="flex-1">
          {children}
        </main>

        {/* Footer */}
        <footer className="border-t border-gray-100 py-6 text-center text-xs text-gray-400">
          RingMatch &mdash; Made with love
        </footer>
      </div>
    </>
  )
}
