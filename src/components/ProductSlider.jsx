import { Swiper, SwiperSlide } from 'swiper/react'
import { FreeMode, Navigation } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/free-mode'
import 'swiper/css/navigation'
import ProductCard from './ProductCard'

export default function ProductSlider({ products }) {
  return (
    <Swiper
      modules={[FreeMode, Navigation]}
      spaceBetween={20}
      freeMode
      navigation
      slidesPerView={1.3}
      breakpoints={{
        480: { slidesPerView: 2.2 },
        768: { slidesPerView: 3.2 },
        1024: { slidesPerView: 4.2 },
        1280: { slidesPerView: 5 },
      }}
      className="!pb-3 !px-1 nova-slider"
    >
      {products.map((p) => (
        <SwiperSlide key={p.id}>
          <ProductCard product={p} />
        </SwiperSlide>
      ))}
    </Swiper>
  )
}
