'use client'

import { Coin } from "@/types/coin"
import { useQuery } from "@tanstack/react-query"
import Image from "next/image"

export function Crypto() {
  const { data: { coins } = { coins: [] }, isLoading, error, refetch } = useQuery({
    queryKey: ['coins'], // ป้ายบอกชื่อบนกล่อง ทำให้รู้ว่า React Query นี้ต้องเก็บ Cache ข้อมูลไว้ที่ไหน
    queryFn: async () => { // บอกว่ากล่องนี้จะไปเอาดึงข้อมูลมาจากที่ไหน
      const response = await fetch('/api/coins')
      if (!response.ok) {
        throw new Error('Failed to fetch coins')
      }
      return response.json()
    },
    staleTime: 1000 * 60, // บอกว่าข้อมูลจะสดกี่นาที จะไม่ดึงใหม่จนกว่าจะครบ 1 นาทีไม่ว่า user จะมี action อะไรก็ตามจนกว่าจะหมดเวลา
    // refetchInterval: 60000, // Auto refetch every minute
  })


  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-500 mx-auto"></div>
          <p className="mt-4 text-gray-400">Loading coins...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-900">
        <div className="text-center">
          <p className="text-red-400 mb-4">Error: {error.message}</p>
          <button
            onClick={() => refetch()}
            className="px-6 py-3 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-900 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
            Trending Cryptocurrencies
          </h1>
          <p className="text-gray-400">
            Top 10 cryptocurrencies by market cap
          </p>
        </div>

        {/* Coins Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {coins && coins.map((coin: Coin) => (
            <div
              key={coin.id}
              className="bg-gray-800 rounded-xl p-6 border border-gray-700 hover:border-indigo-500 transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/20"
            >
              {/* Coin Header */}
              <div className="flex items-center gap-3 mb-4">
                <div className="relative w-12 h-12">
                  <Image
                    src={coin.image}
                    alt={coin.name}
                    width={48}
                    height={48}
                    className="rounded-full"
                  />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-white text-lg">
                    {coin.name}
                  </h3>
                  <p className="text-gray-400 text-sm uppercase">
                    {coin.symbol}
                  </p>
                </div>
              </div>

              {/* Price Info */}
              <div className="space-y-2">
                <div>
                  <p className="text-2xl font-bold text-white">
                    ${coin.current_price.toLocaleString('en-US', {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2
                    })}
                  </p>
                </div>

                {/* 24h Change */}
                <div className="flex items-center gap-2">
                  <span
                    className={`text-sm font-medium px-2 py-1 rounded ${coin.price_change_percentage_24h >= 0
                      ? 'bg-green-500/20 text-green-400'
                      : 'bg-red-500/20 text-red-400'
                      }`}
                  >
                    {coin.price_change_percentage_24h >= 0 ? '↑' : '↓'}
                    {Math.abs(coin.price_change_percentage_24h).toFixed(2)}%
                  </span>
                  <span className="text-gray-500 text-sm">24h</span>
                </div>

                {/* Market Cap */}
                <div className="pt-3 border-t border-gray-700">
                  <p className="text-gray-400 text-xs mb-1">Market Cap</p>
                  <p className="text-white font-medium">
                    ${(coin.market_cap / 1e9).toFixed(2)}B
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer Info */}
        <div className="mt-8 text-center">
          <p className="text-gray-500 text-sm">
            Data updates every minute • Powered by CoinGecko
          </p>
        </div>
      </div>
    </div>
  )
}