const shapes={
 coin:'<circle cx="12" cy="12" r="10" fill="#ffce42" stroke="#ffed8a"/><circle cx="12" cy="12" r="7.3" stroke="#e78c17"/><path d="m12 8 3 4-3 4-3-4Z" fill="#fff4ae" stroke="#fff4ae"/>',
 flag:'M5 21V4m0 1q3-3 7-1t7 0v10q-4 2-7 0t-7 0',right:'m9 6 6 6-6 6',x:'M6 6l12 12M6 18 18 6',
 home:'m2 11 10-8 10 8m-17-2v11h5v-6h4v6h5V9',help:'<circle cx="12" cy="12" r="9.5"/><path d="M9 9a3 3 0 1 1 4.5 2.6Q12 12.3 12 14m0 2.9v.1"/>',
 sound:'M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8M19 5q7 7 0 14',mute:'M3 9h4l5-5v16l-5-5H3zM16 10l5 5m0-5-5 5',
 city:'M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16m6-14v16',
 shop:'M4 12v8h16v-8M2 9l2-5h16l2 5c0 4-5 4-5 0 0 4-5 4-5 0 0 4-5 4-5 0 0 4-5 4-5 0ZM9 20v-5h5v5',
 bag:'M4 8h16l1 12H3Zm4 1V7a4 4 0 1 1 8 0v2M7 13h10',
 cup:'M5 7h14l-2 14H7ZM4 7h16M13 7l2-5h4M6 12h12',coffee:'M3 8h14v6a7 6 0 0 1-14 0Zm14 1h2a3 3 0 0 1 0 6h-2M7 3v2m5-2v2',
 burger:'M3 10a9 7 0 0 1 18 0ZM3 17h18q0 4-4 4H7q-4 0-4-4ZM2 13h6l3 2 4-2h7',
 box:'M3 7l9-5 9 5v10l-9 5-9-5Zm0 0 9 5 9-5m-9 5v10M7 5l9 5v4',
 bagel:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M7 9h.3m8-2h.3m0 10h.3m-9-3h.3"/>',
 basket:'M2 10h20l-3 10H5zm4 0 4-7m8 7-4-7M9 14v2m6-2v2',tower:'M5 21V6L19 3v18M3 21h18M9 10h1m4 0h1m-6 4h1m4 0h1m-4 7v-3h2v3',
 chip:'M5 5h14v14H5zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3M9 9h6v6H9Z',
 car:'M3 17v-6l3-6h12l3 6v6zm-1-6h20M5 17v3m14-3v3M6 14h2m8 0h2',
 scooter:'M3 17h12l3-4M14 4h3l3 12M7 18a2 2 0 1 1-4 0 2 2 0 1 1 4 0Zm15 0a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z',
 island:'M2 20q10-4 20 0M9 18l4-10Q7 4 4 10m9-2q-4-6-9-3m9 3q4-7 8-3m-8 3q6-1 7 4',
 award:'M6 3h12v6a6 6 0 0 1-12 0ZM6 5H2q0 7 5 7m11-7h4q0 7-5 7m-5 3v5m-5 1h10',
 crew:'M13 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM2 20a7 6 0 1 1 14 0M17 5a3 3 0 0 1 0 6m1 3q4 1 4 6',
 up:'M3 17l7-7 4 4 7-9m-6 0h6v6',check:'M4 12l5 5L20 6',star:'m12 2 3 7 7 .5-5 5 1 7-6-4-6 4 1-7-5-5L9 9Z'
}
shapes.house=shapes.home;shapes.hotel=shapes.tower
export function svg(k){
 const path=shapes[k]||shapes.star
 return '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">'+(path[0]==='<'?path:'<path d="'+path+'"/>')+'</svg>'
}
document.querySelectorAll('[data-svg]').forEach(e=>e.innerHTML=svg(e.dataset.svg))
