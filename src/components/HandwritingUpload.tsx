import { useEffect, useState } from 'react'

export function HandwritingUpload({
  files,
  onChange,
}: {
  files: File[]
  onChange: (files: File[]) => void
}) {
  const [previews, setPreviews] = useState<{ name: string; url: string; mime: string }[]>([])

  useEffect(() => {
    const next = files.map((file) => ({
      name: file.name,
      mime: file.type,
      url: URL.createObjectURL(file),
    }))
    setPreviews(next)
    return () => next.forEach((item) => URL.revokeObjectURL(item.url))
  }, [files])

  return (
    <div className="card">
      <div className="kicker">Handwriting Mode</div>
      <h3 className="serif" style={{ marginTop: 0 }}>
        Upload handwritten essay pages
      </h3>
      <p className="muted">
        Photograph or scan each page. Images and PDFs are accepted. Ages 6–10 are strongly encouraged
        to write by hand.
      </p>
      <input
        aria-label="Upload handwritten essay pages"
        type="file"
        accept="image/*,application/pdf"
        multiple
        onChange={(event) => onChange(Array.from(event.target.files ?? []))}
      />
      <div className="grid-2" style={{ marginTop: '0.8rem' }}>
        {previews.map((preview) => (
          <figure key={preview.name} className="q-card">
            {preview.mime.startsWith('image/') ? (
              <img className="preview-thumb" src={preview.url} alt={preview.name} />
            ) : (
              <iframe title={preview.name} src={preview.url} className="preview-thumb" />
            )}
            <figcaption>{preview.name}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  )
}
