import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';
import SliderOneImg from '../../assets/images/banner_1_best_deals.png';
import SliderTwoImg from '../../assets/images/banner_2_mega_shopping.png';
import SliderThreeImg from '../../assets/images/banner_3_fashion.png';
import SliderFourImg from '../../assets/images/banner_4_electronics.png';

const Hero = () => {
  return (
      <section className='section-1'>

                <Swiper
                    modules={[Autoplay, Navigation]}
                    spaceBetween={0}
                    slidesPerView={1}
                    autoplay={{
                        delay: 3000,
                        disableOnInteraction: false,
                    }}
                    loop={true}
                    navigation={true}
                >               
                    <SwiperSlide>
                        <div className="content" style={{ backgroundImage: `url(${SliderOneImg})` }}>                        
                        </div>                   
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="content" style={{ backgroundImage: `url(${SliderTwoImg})` }}>                        
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="content" style={{ backgroundImage: `url(${SliderThreeImg})` }}>                        
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="content" style={{ backgroundImage: `url(${SliderFourImg})` }}>                        
                        </div>
                    </SwiperSlide>                
                </Swiper>

            </section>
  )
}

export default Hero
