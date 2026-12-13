/**
 * @typedef {Object} Task
 * @property {string} id
 * @property {string} title
 * @property {string} category
 * @property {boolean} done
 */

export const categories = ['Kişisel', 'İş', 'Eğitim', 'Sağlık']
export const maxLength = 100
const storageKey = 'sirada.tasks.v1'

// İlk açılışta listeyi denemek için birkaç örnek gösteriyorum.
// Hepsini silersen sayfayı yenilediğinde tekrar gelmezler.
const examples = [
  { id: '1', title: 'Proje sunumunu hazırla', category: 'İş', done: false },
  { id: '2', title: 'React ders notlarını gözden geçir', category: 'Eğitim', done: false },
  { id: '3', title: 'Akşam yürüyüşüne çık', category: 'Sağlık', done: false },
  { id: '4', title: 'Hafta sonu için alışveriş listesi yap', category: 'Kişisel', done: false },
  { id: '5', title: 'Toplantı notlarını ekiple paylaş', category: 'İş', done: true },
  { id: '6', title: 'Kitabın son bölümünü oku', category: 'Kişisel', done: true },
]

// Sadece boşluk girilirse ya da başlık çok uzunsa formda göstereceğimiz uyarıyı döndürüyorum.
export function titleError(title) {
  if (!title.trim()) return 'Görev adını boş bırakma.'
  if (title.trim().length > maxLength) return 'Görev adı en fazla 100 karakter olabilir.'
  return ''
}

// Tarayıcıdan gelen kaydı kontrol ediyorum. Eksik alan varsa bozuk veriyi listeye almıyorum.
function isTask(task) {
  return typeof task?.id === 'string' && task.id.length > 0 &&
    typeof task.title === 'string' && !titleError(task.title) &&
    categories.includes(task.category) && typeof task.done === 'boolean'
}

// Kayıt yoksa örnekleri, kayıt varsa kendi listeni getiriyorum.
// Okuma hatasında eski verinin üstüne yazmamak için kaydı durduruyorum.
export function loadTasks() {
  try {
    const data = localStorage.getItem(storageKey)
    const tasks = data === null ? examples : JSON.parse(data)
    if (!Array.isArray(tasks) || !tasks.every(isTask) ||
        new Set(tasks.map(task => task.id)).size !== tasks.length) {
      throw new Error('Görev listesi geçersiz.')
    }
    return { tasks, error: '' }
  } catch {
    return { tasks: [], error: 'Liste okunamadı. Eski kaydı korumak için değişiklikler geçici. Tarayıcı depolamasını kontrol et.' }
  }
}

// Yer kalmazsa veya tarayıcı izin vermezse liste ekranda kalır, uyarı döner.
export function saveTasks(tasks) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(tasks))
    return ''
  } catch {
    return 'Liste kaydedilemedi. Sayfayı yenilersen son değişiklikler kaybolabilir.'
  }
}

// Düzenlerken aynı isimli başka bir görev de olabilir. O yüzden sadece id eşleşirse güncelliyorum.
export function updateTask(tasks, id, changes) {
  return tasks.map(task => task.id === id ? { ...task, ...changes } : task)
}

// Önce seçilen duruma, sonra aramaya bakıyorum. Türkçe İ ve I harflerini de dikkate alıyorum.
export function filterTasks(tasks, status, search) {
  const query = search.trim().toLocaleLowerCase('tr')
  return tasks.filter(task => {
    const matches = status === 'Tümü' || (status === 'Tamamlanan' ? task.done : !task.done)
    return matches && task.title.toLocaleLowerCase('tr').includes(query)
  })
}
