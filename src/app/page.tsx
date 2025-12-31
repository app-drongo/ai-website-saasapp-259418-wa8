import Hero from '@/components/sections/home/Hero'
import Testimonials from '@/components/sections/home/Testimonials'

export default function HomePage() {
  return (
    <>
      <section id="hero">
        <Hero />
      </section>
      <section id="testimonials">
        <Testimonials />
      </section>
    </>
  )
}