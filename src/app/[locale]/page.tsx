import Header from "@/components/layout/header"
import Banner from "@/components/layout/banner"
import About from "@/components/layout/about"
import Services from "@/components/layout/services"
import Projects from "@/components/layout/projects"
import Contact from "@/components/layout/contact"
import Footer from "@/components/layout/footer"

export default function Page() {
  return (
    <>
      <Header />
      <Banner id="home" className="min-h-[calc(100svh-3.5rem)]" />
      <About id="about" />
      <Services id="services" />
      <Projects id="projects" />
      <Contact id="contact" />
      <Footer />
    </>
  )
}
