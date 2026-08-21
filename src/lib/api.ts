// Thin client for the Flask prediction API — the frontend consumes
// predictions through here, not via direct Supabase queries. The ML
// pipeline (feature engineering, trained models) lives entirely in the
// backend; querying Supabase directly from the browser would bypass it.
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL as string

async function request<T>(path: string): Promise<T> {
  const res = await fetch(`${API_BASE_URL}${path}`)
  if (!res.ok) {
    throw new Error(`API request failed: ${res.status} ${res.statusText}`)
  }
  return res.json() as Promise<T>
}

export interface HealthResponse {
  status: string
}

export interface GamePrediction {
  game_id: string
  home_win_probability: number
  confidence: number
}

export interface PlayerPrediction {
  player_id: string
  predictions: {
    points: [number, number]
  }
}

export function getHealth(): Promise<HealthResponse> {
  return request<HealthResponse>('/health')
}

export function getGamePrediction(gameId: string): Promise<GamePrediction> {
  return request<GamePrediction>(`/api/predictions/game/${gameId}`)
}

export function getPlayerPrediction(playerId: string): Promise<PlayerPrediction> {
  return request<PlayerPrediction>(`/api/predictions/player/${playerId}`)
}
