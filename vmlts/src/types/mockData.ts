import type { WatchlistItem, Position, Lesson, Challenge, MarketItem } from '../types'

export const WATCHLIST: WatchlistItem[] = [
  { symbol:'AAPL', name:'Apple',   market:'NASDAQ', price:'$189.45', change:'+1.24%', positive:true,  color:'rgba(255,183,0,.15)',   sparkPoints:'0,22 10,18 20,20 30,12 40,14 50,8 60,10' },
  { symbol:'TSLA', name:'Tesla',   market:'NASDAQ', price:'$248.30', change:'-2.11%', positive:false, color:'rgba(59,130,246,.15)',  sparkPoints:'0,8 10,12 20,10 30,16 40,14 50,20 60,18' },
  { symbol:'BTC',  name:'Bitcoin', market:'Crypto', price:'$67,420', change:'+3.87%', positive:true,  color:'rgba(139,92,246,.15)', sparkPoints:'0,20 10,16 20,8 30,12 40,6 50,10 60,4'  },
  { symbol:'EUR',  name:'EUR/USD', market:'Forex',  price:'1.0842',  change:'+0.18%', positive:true,  color:'rgba(16,185,129,.15)', sparkPoints:'0,14 10,12 20,16 30,14 40,10 50,12 60,14' },
]

export const POSITIONS: Position[] = [
  { symbol:'BTC/USD', type:'Long',  size:'0.15 BTC',   pnl:'+$842.30', pnlPct:'+12.4%', positive:true  },
  { symbol:'AAPL',    type:'Long',  size:'10 shares',  pnl:'+$124.50', pnlPct:'+7.0%',  positive:true  },
  { symbol:'EUR/USD', type:'Short', size:'1000 units', pnl:'-$23.10',  pnlPct:'-2.1%',  positive:false },
]

export const LESSONS: Lesson[] = [
  { id:'l1', title:'Intro to Stock Markets',  modules:8,  duration:'45 min',  level:'Beginner',     progress:75, locked:false, icon:'📈', color:'rgba(59,130,246,.15)'  },
  { id:'l2', title:'Technical Analysis',      modules:12, duration:'90 min',  level:'Intermediate', progress:25, locked:false, icon:'📊', color:'rgba(0,212,170,.15)'   },
  { id:'l3', title:'Fundamental Analysis',    modules:10, duration:'75 min',  level:'Intermediate', progress:0,  locked:false, icon:'🔍', color:'rgba(245,158,11,.15)'  },
  { id:'l4', title:'Options & Derivatives',   modules:15, duration:'120 min', level:'Advanced',     progress:0,  locked:true,  icon:'🏦', color:'rgba(139,92,246,.15)'  },
  { id:'l5', title:'Crypto & Blockchain',     modules:9,  duration:'60 min',  level:'Intermediate', progress:0,  locked:false, icon:'₿',  color:'rgba(251,191,36,.15)'  },
]

export const CHALLENGES: Challenge[] = [
  { id:'c1', name:'Bull Run Challenge', xp:500, endsIn:'3 days', description:'Achieve a 10% portfolio gain in a 7-day period using only long positions.', progress:60, target:'10% gain', current:'6.0%', icon:'🏆', color:'rgba(245,158,11,.15)', upcoming:false },
  { id:'c2', name:'Speed Trader',       xp:300, endsIn:'1 day',  description:'Complete 5 profitable trades within 24 hours using technical analysis.', progress:80, target:'5 trades', current:'4/5',   icon:'⚡', color:'rgba(16,185,129,.15)',  upcoming:false },
  { id:'c3', name:'Overnight Hold',     xp:400, endsIn:'Starts in 2 days', description:'Hold a position overnight and close with a profit. Tests patience & risk management.', progress:0,  target:'1 trade', current:'0/1',   icon:'🌙', color:'rgba(59,130,246,.15)',  upcoming:true  },
]

export const MARKETS: MarketItem[] = [
  { symbol:'BTC/USD', name:'Bitcoin',  type:'CRYPTO', price:'$67,420.00', change:'+3.87%', positive:true,  high:'$68,200', low:'$64,800', volume:'$42.1B' },
  { symbol:'AAPL',    name:'Apple',    type:'STOCK',  price:'$189.45',    change:'+1.24%', positive:true,  high:'$191.20', low:'$186.50', volume:'$8.4B'  },
  { symbol:'EUR/USD', name:'Euro/USD', type:'FOREX',  price:'1.0842',     change:'+0.18%', positive:true,  high:'1.0871',  low:'1.0810',  volume:'$6.2T'  },
  { symbol:'ETH/USD', name:'Ethereum', type:'CRYPTO', price:'$3,284.50',  change:'-1.33%', positive:false, high:'$3,340',  low:'$3,210',  volume:'$18.7B' },
]
