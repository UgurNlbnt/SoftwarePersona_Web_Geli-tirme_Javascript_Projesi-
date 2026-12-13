import React from 'react'
import Icon from './Icon'

// Kutucuğa ya da görev adına tıklayınca durum değişir. Kalem ve çöp kutusu sadece bu satır için pencere açar.
export default function TaskRow({ task, onToggle, onOpen }) {
  return (
    <li>
      <label className="task">
        <input type="checkbox" checked={task.done} onChange={() => onToggle(task)} />
        <span className="box"><Icon name="check" size={17} /></span>
        <span>{task.title}</span>
      </label>
      <span className="tag" data-category={task.category}>
        <Icon name={task.category} size={16} />{task.category}
      </span>
      <div className="actions">
        <button className="icon" title="Düzenle" aria-label={`Düzenle: ${task.title}`}
          onClick={() => onOpen({ mode: 'edit', task })}><Icon name="edit" size={18} /></button>
        <button className="icon remove" title="Sil" aria-label={`Sil: ${task.title}`}
          onClick={() => onOpen({ mode: 'delete', task })}><Icon name="trash" size={19} /></button>
      </div>
    </li>
  )
}
