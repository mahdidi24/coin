import AboutCoin from '@/components/AboutCoin/AboutCoin'
import MoreAboutCoin from '@/components/MoreAboutCoin/MoreAboutCoin'
import OrderBox from '@/components/OrderBox/OrderBox'
import Questions from '@/components/Questions/Questions'
import Chart from '@/components/Chart/Chart'






 async function page({ params }: { params: Promise<{ currency_code: string }> }) {

  const { currency_code } = await params; 

  
 


  return (
    <>
    
    <OrderBox currencyCode={currency_code}/>
    
    <AboutCoin currencyCode={currency_code}/>

    <Chart currencyCode={currency_code}/>

    <MoreAboutCoin currencyCode={currency_code} />

    <Questions />

    
  
    
    </>
  )
}

export default page
