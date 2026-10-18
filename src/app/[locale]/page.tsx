import Header from "@/components/layout/header"
import Banner from "@/components/layout/banner"
import Services from "@/components/layout/services"

export default function Page() {
  return (
    <>
      <Header />
      <Banner id="home" className="min-h-[calc(100svh-3.5rem)]" />
      <Services id="services" />
    </>
  )
}
