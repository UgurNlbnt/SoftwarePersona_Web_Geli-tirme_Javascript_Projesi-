import React from 'react'

const paths = {
  plus: 'M5 12h14M12 5v14',
  search: 'M17 10.5a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0ZM16 16l5 5',
  edit: 'm4 16 12-12q1.5-1.5 3 0l1 1q1.5 1.5 0 3L8 20l-5 1zM14 6l4 4M13 21h8',
  trash: 'M3 6h18M9 6V3h6v3M5 6l1 14q0 1 2 1h8q2 0 2-1l1-14M10 10v7m4-7v7',
  check: 'm5 12 5 5 9-10',
  close: 'M6 6l12 12M6 18 18 6',
  calendar: 'M7 3v4m10-4v4M3 10h18M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2Z',
  moon: 'M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z',
  sun: 'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
  İş: 'M4 7h16q1 0 1 1v11q0 1-1 1H4q-1 0-1-1V8q0-1 1-1ZM9 7V4h6v3M3 12q9 4 18 0M12 13v3',
  Eğitim: 'm2 9 10-5 10 5-10 5zM6 11v6q6 5 12 0v-6M22 9v7',
  Sağlık: 'M12 21 4 13C-2 6 7 0 12 7c5-7 14-1 8 6Z',
  Kişisel: 'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM5 21a7 7 0 0 1 14 0',
}

// Aynı simgeyi farklı boylarda kullanıyorum. Ekran okuyucu simge yerine düğmenin adını okur.
export default function Icon({ name, size = 20 }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  )
}
