export const dynamic = "force-static";

export async function GET(request: Request) {
  // ต้อง export เป็น named function เท่านั้น สำหรับ Http method ใน nextjs
  const response = await fetch(
    "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false",
    {
      headers: {
        "Content-Type": "application/json",
        "x-cg-demo-api-key": process.env.NEXT_PUBLIC_COINGECKO_API_KEY!,
      },
      cache: "no-store",
    }
  );

  if (!response.ok) throw new Error(`CoinGecko API Error ${response.status}`);

  const coins = await response.json();
  return Response.json({
    coins,
    // การ Return ถ้าไม่ได้ทำ pagination, metadata สามารถ return coin ได้โดยตรงเลยโดยไม่ต้องส่งออกเป็นรูปแบบ {coin}
  });
}
