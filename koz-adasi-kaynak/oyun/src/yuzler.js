import { YUZLER } from './model.js';
Object.assign(YUZLER, {
  yanki:{iris:['#0a4147','#1baea2','#98fcda'],kas:'#1c1523',kk:.0085,gw:.024,gh:.018,gy:.11,ek(g){
    g.strokeStyle='#ffcc78';g.lineWidth=.003;
    for(const s of [-1,1])for(let i=0;i<2;i++){g.beginPath();g.moveTo(s*(.05+i*.013),.082);g.lineTo(s*(.069+i*.013),.063);g.stroke();}
  }},
  lal:{iris:['#57112f','#c42259','#ffb3b0'],kas:'#623548',gw:.027,gh:.024,kk:.0056,gy:.109,ek(g){
    g.fillStyle='#aa1843';g.beginPath();g.moveTo(.057,.082);g.lineTo(.064,.072);g.lineTo(.057,.06);g.lineTo(.05,.072);g.fill();
  }},
  bogac: { iris: ['#2c1408', '#7a4218', '#c98b4a'], kas: '#2a1a16', kk: .0105, gw: .0225, gh: .0148, gy: .11, ay: .0355, by: .067 },
  poyraz: { iris: ['#0f4a66', '#2aa3b8', '#b6f5ee'], kas: '#7f9db4', kk: .0058 },
  koz: { iris: ['#7a2208', '#e06a14', '#ffd36a'], kas: '#231a20', kk: .0098, gw: .0228, gh: .0152, gy: .112, by: .068, ay: .043, ek(g) { g.strokeStyle = 'rgba(226,152,112,.95)'; g.lineWidth = .0036; g.beginPath(); g.moveTo(.03, .17); g.lineTo(.062, .068); g.stroke(); } },
  ayaz: { iris: ['#2a4a8a', '#5aa0e0', '#d8f4ff'], kas: '#8a4526', kk: .0058, gw: .028, gh: .0265, ek(g) { g.fillStyle = 'rgba(236,96,92,.34)'; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(s * .063, .066, .015, .008, 0, 0, 7); g.fill(); } } },
  gumbur: { iris: ['#2a160c', '#6d4020', '#b98350'], kas: '#241a1c', kk: .0125, gw: .0225, gh: .017, gy: .11, ay: .033, by: .07, ek(g) { g.fillStyle = 'rgba(214,92,70,.32)'; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(s * .07, .075, .018, .012, 0, 0, 7); g.fill(); } } },
  mercan: { iris: ['#0d4a44', '#1fa08a', '#a8f2d8'], kas: '#b8402f', kk: .0066, gw: .0268, gh: .0225, ek(g) { g.fillStyle = 'rgba(140,72,44,.55)'; for (const [x, y] of [[-.056, .073], [-.047, .08], [-.066, .08], [.056, .073], [.047, .08], [.066, .08]]) { g.beginPath(); g.arc(x, y, .0021, 0, 7); g.fill(); } } },
  hurda: { iris: ['#5a3a08', '#d99a1a', '#ffe79a'], kas: '#4a3022', kk: .0078, gw: .0285, gh: .026, ek(g) { g.fillStyle = 'rgba(40,40,48,.42)'; g.beginPath(); g.ellipse(-.058, .066, .016, .007, .3, 0, 7); g.fill(); g.beginPath(); g.ellipse(.05, .042, .01, .005, -.4, 0, 7); g.fill(); g.fillStyle = '#f3efe2'; g.save(); g.translate(.004, .072); g.rotate(-.12); g.fillRect(-.018, -.0055, .036, .011); g.restore(); } },
  perde: { iris: ['#5a1206', '#e0481a', '#ffc76a'], kas: '#15131c', kk: .006, gw: .0262, gh: .0165, tekGoz: 1, gy: .104 },
  zerre: { iris: ['#0d5a52', '#3fe0c4', '#e0fff4'], kas: '#2a1c18', kk: .0095, gw: .0255, gh: .0165, gy: .112, agizsiz: 1 },
  sureyya: { iris: ['#3a1f7a', '#8a5ce0', '#f0d8ff'], kas: '#5a3f96', kk: .0055, gw: .0282, gh: .027, ek(g) { g.strokeStyle = 'rgba(237,194,90,.95)'; g.lineWidth = .0022; for (const a of [0, 1, 2]) { const q = a * 1.0472; g.beginPath(); g.moveTo(-.064 + Math.cos(q) * .0078, .066 + Math.sin(q) * .0078); g.lineTo(-.064 - Math.cos(q) * .0078, .066 - Math.sin(q) * .0078); g.stroke(); } } },
  haydut: { iris: ['#2a1a10', '#6a4a2a', '#b0855a'], kas: '#241a18', kk: .0115, gw: .023, gh: .0145, gy: .11, agizsiz: 1 },
  korsan: { iris: ['#10303a', '#3a7a8a', '#a8dce0'], kas: '#2a1d18', kk: .01, gw: .0235, gh: .0155, gy: .11, ek(g) { g.strokeStyle = 'rgba(232,170,140,.95)'; g.lineWidth = .0036; g.beginPath(); g.moveTo(-.05, .16); g.lineTo(-.036, .062); g.stroke(); } },
});
