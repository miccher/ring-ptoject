import { useState } from 'react'
import { doc, getDoc } from 'firebase/firestore'
import { db } from '../lib/firebase'
import Layout from '../components/Layout'
import RingProfile from '../components/RingProfile'

export default function FindPage() {
  const [idInput, setIdInput]   = useState('')
  const [status, setStatus]     = useState('idle') // idle | loading | found | notfound | error
  const [profile, setProfile]   = useState(null)

  async function handleSearch(e) {
    e.preventDefault()
    const id = idInput.trim()
    if (!id) return

    setStatus('loading')
    setProfile(null)

    try {
      const snap = await getDoc(doc(db, 'rings', id))
      if (snap.exists()) {
        setProfile(snap.data())
        setStatus('found')
      } else {
        setStatus('notfound')
      }
    } catch (err) {
      console.error(err)
      setStatus('error')
    }
  }

  return (
    <Layout title="Find Her Ring — RingMatch">
      <div className="max-w-xl mx-auto px-4 py-12 space-y-8">

        {/* Heading */}
        <div>
          <h1 className="font-serif text-3xl font-bold text-gray-900 mb-1">Find Her Dream Ring</h1>
          <p className="text-gray-500 text-sm">Enter her Israeli ID number to see her preferences.</p>
        </div>

        {/* Search form */}
        <form onSubmit={handleSearch} className="flex gap-3">
          <input
            className="input-field flex-1"
            type="text"
            inputMode="numeric"
            placeholder="Her ID number"
            maxLength={9}
            value={idInput}
            onChange={(e) => setIdInput(e.target.value.replace(/\D/g, ''))}
          />
          <button
            type="submit"
            disabled={status === 'loading' || !idInput.trim()}
            className="btn-primary whitespace-nowrap"
          >
            {status === 'loading' ? 'Searching…' : 'Find'}
          </button>
        </form>

        {/* States */}
        {status === 'notfound' && (
          <div className="text-center py-12 text-gray-500">
            <div className="text-4xl mb-3">🔍</div>
            <p className="font-medium text-gray-700 mb-1">Nothing found.</p>
            <p className="text-sm">Maybe she hasn&apos;t saved her dream ring yet.</p>
          </div>
        )}

        {status === 'error' && (
          <div className="text-center py-8 text-red-500 text-sm">
            Something went wrong. Please try again.
          </div>
        )}

        {status === 'found' && profile && (
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-xl text-gray-900">{profile.name}</h2>
            </div>
            <RingProfile data={profile} />
          </div>
        )}
      </div>
    </Layout>
  )
}
