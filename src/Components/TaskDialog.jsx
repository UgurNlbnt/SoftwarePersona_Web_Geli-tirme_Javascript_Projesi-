import React, { useEffect, useRef, useState } from 'react'
import { categories, maxLength, titleError } from '../Interfaces/task'
import Icon from './Icon'

// Ekleme ve düzenleme için aynı formu kullanıyorum. Silme işleminde önce görev adını gösterip onay istiyorum.
export default function TaskDialog({ mode, task, onClose, onSave }) {
  const dialog = useRef(null)
  const [title, setTitle] = useState(task?.title ?? '')
  const [category, setCategory] = useState(task?.category ?? categories[0])
  const [error, setError] = useState('')
  const deleting = mode === 'delete'
  const heading = { add: 'Yeni görev', edit: 'Görevi düzenle', delete: 'Görevi sil' }

  // Odak pencerenin içinde kalır. Escape ile kapatırsan değişiklikler kaydedilmez.
  useEffect(() => {
    dialog.current.showModal()
    dialog.current.querySelector(deleting ? '.cancel' : 'input').focus()
  }, [deleting])

  // Başlık uygun değilse pencereyi kapatmıyorum. Böylece yazdığını kaybetmeden düzeltebilirsin.
  function submit(event) {
    event.preventDefault()
    const warning = titleError(title)
    if (!deleting && warning) {
      setError(warning)
      dialog.current.querySelector('input').focus()
      return
    }
    onSave({ title: title.trim(), category })
  }

  return (
    <dialog ref={dialog} onCancel={onClose} aria-labelledby="heading">
      <form onSubmit={submit}>
        <div className="line">
          <h2 id="heading">{heading[mode]}</h2>
          <button type="button" className="icon" aria-label="Kapat" onClick={onClose}><Icon name="close" /></button>
        </div>
        {deleting ? (
          <p>“<strong>{task.title}</strong>” görevini silmek istediğine emin misin? Bu işlemi geri alamazsın.</p>
        ) : (
          <>
            <label htmlFor="title">Görev adı</label>
            <input id="title" placeholder="Ne yapacaksın?" value={title} maxLength={maxLength}
              aria-invalid={!!error} aria-describedby={error ? 'error' : undefined}
              onChange={event => { setTitle(event.target.value); setError('') }} />
            {error && <small id="error" role="alert">{error}</small>}
            <fieldset>
              <legend>Kategori</legend>
              <div className="choices">
                {categories.map(item => (
                  <label key={item} className="tag" data-category={item}>
                    <input type="radio" name="category" checked={item === category} onChange={() => setCategory(item)} />
                    <Icon name={item} size={16} />{item}
                  </label>
                ))}
              </div>
            </fieldset>
          </>
        )}
        <div className="buttons">
          <button type="button" className="cancel" onClick={onClose}>Vazgeç</button>
          <button className={deleting ? 'danger' : 'primary'} type="submit">
            {deleting ? 'Sil' : mode === 'add' ? 'Görev ekle' : 'Kaydet'}
          </button>
        </div>
      </form>
    </dialog>
  )
}
