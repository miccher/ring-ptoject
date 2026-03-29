import { useState } from 'react'
import { doc, setDoc, serverTimestamp } from 'firebase/firestore'
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage'
import { db, storage } from '../lib/firebase'
import Layout from '../components/Layout'
import MultiSelect from '../components/MultiSelect'
import SingleSelect from '../components/SingleSelect'
import ImageUploader from '../components/ImageUploader'

const RING_SIZES = Array.from({ length: 17 }, (_, i) => String(44 + i)) // 44–60
const METALS         = ['Gold', 'White Gold', 'Rose Gold', 'Platinum']
const DIAMOND_TYPES  = ['Natural', 'Lab', 'No preference']
const DIAMOND_SHAPES = ['Round', 'Oval', 'Princess', 'Emerald', 'Pear']
const STYLES         = ['Minimal', 'Vintage', 'Classic', 'Unique', 'Bold']

const EMPTY_FORM = {
  name:         '',
  id:           '',
  ringSize:     '',
  metal:        [],
  diamondType:  '',
  diamondShape: '',
  style:        [],
  notes:        '',
}

export default function CreatePage() {
  const [form, setForm]       = useState(EMPTY_FORM)
  const [files, setFiles]     = useState([])
  const [status, setStatus]   = useState('idle') // idle | uploading | success | error
  const [errorMsg, setError]  = useState('')

  function set(field) {
    return (value) => setForm((prev) => ({ ...prev, [field]: value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')

    // Basic validation
    if (!form.id.trim())       return setError('Israeli ID number is required.')
    if (!form.name.trim())     return setError('Full name is required.')
    if (!form.ringSize)        return setError('Please select a ring size.')

    setStatus('uploading')

    try {
      // Upload images and collect URLs
      const imageUrls = await Promise.all(
        files.map(async (file) => {
          const storageRef = ref(storage, `rings/${form.id.trim()}/${Date.now()}-${file.name}`)
          await uploadBytes(storageRef, file)
          return getDownloadURL(storageRef)
        })
      )

      // Save document
      await setDoc(doc(db, 'rings', form.id.trim()), {
        name:         form.name.trim(),
        id:           form.id.trim(),
        ringSize:     form.ringSize,
        metal:        form.metal,
        diamondType:  form.diamondType,
        diamondShape: form.diamondShape,
        style:        form.style,
        notes:        form.notes.trim(),
        images:       imageUrls,
        createdAt:    serverTimestamp(),
      })

      setStatus('success')
    } catch (err) {
      console.error(err)
      setError('Something went wrong. Please try again.')
      setStatus('idle')
    }
  }

  if (status === 'success') {
    return (
      <Layout title="Saved — RingMatch">
        <div className="max-w-md mx-auto px-4 py-24 text-center space-y-4">
          <div className="text-5xl">💍</div>
          <h1 className="font-serif text-2xl text-gray-900">Your dream ring is saved.</h1>
          <p className="text-gray-500">One day, he&apos;ll find it ❤️</p>
        </div>
      </Layout>
    )
  }

  return (
    <Layout title="Save Your Ring — RingMatch">
      <div className="max-w-xl mx-auto px-4 py-12">
        <div className="mb-8">
          <h1 className="font-serif text-3xl font-bold text-gray-900 mb-1">Save Your Dream Ring</h1>
          <p className="text-gray-500 text-sm">Fill in your preferences so he can find the perfect ring.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">

          {/* Basic info */}
          <Card>
            <FormField label="Full Name">
              <input
                className="input-field"
                type="text"
                placeholder="Your full name"
                value={form.name}
                onChange={(e) => set('name')(e.target.value)}
              />
            </FormField>

            <FormField label="Israeli ID Number" hint="This is how he'll find your preferences.">
              <input
                className="input-field"
                type="text"
                inputMode="numeric"
                placeholder="000000000"
                maxLength={9}
                value={form.id}
                onChange={(e) => set('id')(e.target.value.replace(/\D/g, ''))}
              />
            </FormField>

            <FormField label="Ring Size">
              <select
                className="input-field"
                value={form.ringSize}
                onChange={(e) => set('ringSize')(e.target.value)}
              >
                <option value="">Select your size…</option>
                {RING_SIZES.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </FormField>
          </Card>

          {/* Metal */}
          <Card>
            <FormField label="Metal" hint="Select all you like">
              <MultiSelect options={METALS} value={form.metal} onChange={set('metal')} />
            </FormField>
          </Card>

          {/* Diamond */}
          <Card>
            <FormField label="Diamond Type">
              <SingleSelect options={DIAMOND_TYPES} value={form.diamondType} onChange={set('diamondType')} />
            </FormField>

            <FormField label="Diamond Shape">
              <SingleSelect options={DIAMOND_SHAPES} value={form.diamondShape} onChange={set('diamondShape')} />
            </FormField>
          </Card>

          {/* Style */}
          <Card>
            <FormField label="Style" hint="Select all that apply">
              <MultiSelect options={STYLES} value={form.style} onChange={set('style')} />
            </FormField>
          </Card>

          {/* Images */}
          <Card>
            <FormField label="Inspiration Images" hint="Upload ring photos you love">
              <ImageUploader files={files} onChange={setFiles} />
            </FormField>
          </Card>

          {/* Notes */}
          <Card>
            <FormField label="Notes">
              <textarea
                className="input-field resize-none"
                rows={4}
                placeholder="Anything else you want him to know…"
                value={form.notes}
                onChange={(e) => set('notes')(e.target.value)}
              />
            </FormField>
          </Card>

          {/* Error */}
          {errorMsg && (
            <p className="text-red-500 text-sm">{errorMsg}</p>
          )}

          {/* Submit */}
          <button
            type="submit"
            disabled={status === 'uploading'}
            className="btn-primary w-full text-base"
          >
            {status === 'uploading' ? 'Saving…' : 'Save My Dream Ring'}
          </button>
        </form>
      </div>
    </Layout>
  )
}

function Card({ children }) {
  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-5 space-y-5 shadow-sm">
      {children}
    </div>
  )
}

function FormField({ label, hint, children }) {
  return (
    <div>
      <label className="section-label">{label}</label>
      {hint && <p className="text-xs text-gray-400 mb-2">{hint}</p>}
      {children}
    </div>
  )
}
