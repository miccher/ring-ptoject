import { useRef } from 'react'

/**
 * Image uploader with local preview.
 * files: File[]  onChange: (files: File[]) => void
 */
export default function ImageUploader({ files, onChange }) {
  const inputRef = useRef(null)

  function handleFiles(incoming) {
    const valid = Array.from(incoming).filter((f) => f.type.startsWith('image/'))
    onChange([...files, ...valid])
  }

  function removeFile(index) {
    onChange(files.filter((_, i) => i !== index))
  }

  function handleDrop(e) {
    e.preventDefault()
    handleFiles(e.dataTransfer.files)
  }

  return (
    <div className="space-y-3">
      {/* Drop zone */}
      <div
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
        onClick={() => inputRef.current?.click()}
        className="border-2 border-dashed border-gray-200 rounded-2xl p-8
                   flex flex-col items-center justify-center gap-2
                   cursor-pointer hover:border-gold-300 hover:bg-gold-50/30
                   transition-colors duration-200"
      >
        <span className="text-3xl">💍</span>
        <p className="text-sm text-gray-500">Drag & drop images here, or <span className="text-gold-600 font-medium">browse</span></p>
        <p className="text-xs text-gray-400">JPG, PNG, WEBP</p>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />
      </div>

      {/* Previews */}
      {files.length > 0 && (
        <div className="grid grid-cols-3 gap-3">
          {files.map((file, i) => (
            <div key={i} className="relative rounded-xl overflow-hidden aspect-square bg-gray-100 group">
              <img
                src={URL.createObjectURL(file)}
                alt={`preview ${i + 1}`}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => removeFile(i)}
                className="absolute top-1 right-1 w-6 h-6 rounded-full bg-black/60
                           text-white text-xs flex items-center justify-center
                           opacity-0 group-hover:opacity-100 transition-opacity"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
