import test from 'node:test'
import assert from 'node:assert/strict'
import { titleError, filterTasks, updateTask, loadTasks, saveTasks } from '../src/Interfaces/task.js'

const tasks = [
  { id: 'a', title: 'İş başvurusu yap', category: 'İş', done: false },
  { id: 'b', title: 'İş başvurusu yap', category: 'İş', done: true },
]

test('Boşluklardan oluşan ve 100 karakteri aşan başlıklar kabul edilmez', () => {
  assert.ok(titleError('   '))
  assert.ok(titleError('a'.repeat(101)))
  assert.equal(titleError('a'.repeat(100)), '')
})

test('İki görev aynı adı taşısa bile sadece seçilen görev güncellenir', () => {
  const result = updateTask(tasks, 'a', { title: 'CV hazırla' })
  assert.equal(result[0].title, 'CV hazırla')
  assert.equal(result[1], tasks[1])
  assert.equal(tasks[0].title, 'İş başvurusu yap')
})

test('Arama Türkçe harfleri ve seçili durumu birlikte dikkate alır', () => {
  assert.deepEqual(filterTasks(tasks, 'Bekleyen', ' iş '), [tasks[0]])
  assert.deepEqual(filterTasks(tasks, 'Tamamlanan', 'İŞ'), [tasks[1]])
  assert.deepEqual(filterTasks(tasks, 'Tümü', 'kitap'), [])
})

test('Son görev silinince başlangıç örnekleri yeniden yüklenmez', () => {
  const storage = new Map()
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    value: {
      getItem: key => storage.get(key) ?? null,
      setItem: (key, value) => storage.set(key, value),
    },
  })
  assert.ok(loadTasks().tasks.length)
  assert.equal(saveTasks(tasks), '')
  assert.deepEqual(loadTasks().tasks, tasks)
  saveTasks([])
  assert.deepEqual(loadTasks(), { tasks: [], error: '' })
})

test('Bozuk kayıt ve dolu depolama alanı için uyarı döner', () => {
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    value: {
      getItem: () => '{',
      setItem: () => { throw new Error('Alan dolu') },
    },
  })
  assert.ok(loadTasks().error)
  assert.ok(saveTasks(tasks))
})
