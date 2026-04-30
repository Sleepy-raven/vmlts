export interface WatchlistItem {
  symbol: string
  name:   string
  market: string
  price:  string
  change: string
  positive: boolean
  color:  string
  sparkPoints: string
}

export interface Position {
  symbol:   string
  type:     'Long' | 'Short'
  size:     string
  pnl:      string
  pnlPct:   string
  positive: boolean
}

export interface Lesson {
  id:       string
  title:    string
  modules:  number
  duration: string
  level:    'Beginner' | 'Intermediate' | 'Advanced'
  progress: number
  locked:   boolean
  icon:     string
  color:    string
}

export interface Challenge {
  id:          string
  name:        string
  xp:          number
  endsIn:      string
  description: string
  progress:    number
  target:      string
  current:     string
  icon:        string
  color:       string
  upcoming:    boolean
}

export interface MarketItem {
  symbol:   string
  name:     string
  type:     string
  price:    string
  change:   string
  positive: boolean
  high:     string
  low:      string
  volume:   string
}
