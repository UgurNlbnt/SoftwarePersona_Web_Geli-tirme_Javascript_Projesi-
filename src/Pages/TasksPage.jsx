import React, { useState } from 'react'
import TaskDialog from '../Components/TaskDialog'
import TaskRow from '../Components/TaskRow'
import Icon from '../Components/Icon'
import { filterTasks, loadTasks, saveTasks, updateTask } from '../Interfaces/task'
import logo from '../logo.svg'

// Filtreler sadece ekrandaki satırları değiştiriyor. İlerlemeyi her zaman tüm listeye göre hesaplıyorum.
export default function TasksPage() {
  const [initial] = useState(loadTasks)
  const [tasks, setTasks] = useState(initial.tasks)
  const [error, setError] = useState(initial.error)
  const [status, setStatus] = useState('Tümü')
  const [search, setSearch] = useState('')
  const [dialog, setDialog] = useState(null)
  const [dark, setDark] = useState(false)

  const completed = tasks.filter(task => task.done).length
  const counts = { Tümü: tasks.length, Bekleyen: tasks.length - completed, Tamamlanan: completed }
  const visible = filterTasks(tasks, status, search)
  const percent = tasks.length ? Math.round(100 * completed / tasks.length) : 0
  const today = new Date().toLocaleDateString('tr-TR', { dateStyle: 'full' })

  // Boş listeyi de kaydediyorum. Böylece son görevi sildiğinde örnekler geri gelmiyor.
  function commit(next) {
    setTasks(next)
    if (!initial.error) setError(saveTasks(next))
  }

  // Yanlışlıkla tamamladığın göreve tekrar tıklarsan bekleyenlere geri döner.
  function toggle(task) {
    commit(updateTask(tasks, task.id, { done: !task.done }))
  }

  // Arama açıkken eklediğin veya adını değiştirdiğin görev gözden kaçmasın diye filtreyi temizliyorum.
  function save({ title, category }) {
    const { mode, task } = dialog
    if (mode === 'delete') {
      commit(tasks.filter(item => item.id !== task.id))
    } else if (mode === 'edit') {
      commit(updateTask(tasks, task.id, { title, category }))
      setSearch('')
    } else {
      const id = crypto.randomUUID()
      commit([{ id, title, category, done: false }, ...tasks])
      setStatus('Tümü')
      setSearch('')
    }
    setDialog(null)
  }

  return (
    <div className={dark ? 'app dark' : 'app'}>
      <header>
        <div className="wrap line">
          <strong className="brand"><img width="36" height="36" src={logo} alt="" />Sırada</strong>
          <div className="utilities">
            <span><Icon name="calendar" size={18} />{today}</span>
            <button className="icon theme" aria-label={dark ? 'Açık tema' : 'Koyu tema'} onClick={() => setDark(!dark)}>
              <Icon name={dark ? 'sun' : 'moon'} />
            </button>
          </div>
        </div>
      </header>
      <main className="wrap">
        <section className="hero" aria-label="Genel ilerleme">
          <h1>Görevlerim</h1>
          <p>{tasks.length ? `${tasks.length} görevden ${completed} tanesini tamamladın.` : 'İlk görevini ekleyerek başla.'}</p>
          <div className="progress">
            <progress value={percent} max="100" aria-label="Tamamlanma oranı" />
            <strong>%{percent}</strong>
          </div>
        </section>
        {error && <p className="warning" role="alert">{error}</p>}
        <div className="toolbar line">
          <div className="filters" role="group" aria-label="Duruma göre filtrele">
            {Object.entries(counts).map(([name, count]) => (
              <button key={name} aria-pressed={name === status} onClick={() => setStatus(name)}>
                {name}<span>{count}</span>
              </button>
            ))}
          </div>
          <label className="search">
            <Icon name="search" size={19} />
            <input type="search" placeholder="Görev ara" aria-label="Görev ara" value={search}
              onChange={event => setSearch(event.target.value)} />
          </label>
          <button className="primary" onClick={() => setDialog({ mode: 'add' })}>
            <Icon name="plus" />Yeni görev
          </button>
        </div>
        {visible.length ? (
          <ul aria-label="Görev listesi">
            {visible.map(task => <TaskRow key={task.id} task={task} onToggle={toggle} onOpen={setDialog} />)}
          </ul>
        ) : (
          <p className="empty" role="status">
            {!tasks.length ? 'Henüz görev yok.' : search.trim() ? 'Aramana uygun görev bulunamadı.' :
              status === 'Bekleyen' ? 'Tüm görevleri tamamladın!' : 'Henüz tamamladığın görev yok.'}
          </p>
        )}
      </main>
      {dialog && <TaskDialog {...dialog} onClose={() => setDialog(null)} onSave={save} />}
    </div>
  )
}
