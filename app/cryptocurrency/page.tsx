import { Crypto } from "@/components/Dashboard"

// metadata ทำงานเฉพาะ server component 
export const metadata = {
  title: 'Trending Cryptocurrencies | My D-Apps',
  description: 'Top 10 cryptocurrencies by market cap - Real-time prices and market data'
}

const page = async () => {

  return (
    <div>
      <Crypto />
    </div>
  )
}

export default page