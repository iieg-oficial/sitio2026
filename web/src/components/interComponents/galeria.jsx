import { useState } from 'react';
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/navigation";
import "swiper/css/thumbs";
import { FreeMode, Navigation, Thumbs } from "swiper/modules";
import "../home/banners/banners.css";

export default function Galeria({ images }) {
    const [thumbsSwiper, setThumbsSwiper] = useState(null);

    return (
        <div className="galeria-imagenes">            
            {images?.length > 0 ? (
                <>
                    <Swiper
                        style={{
                            "--swiper-navigation-color": "#fff",
                            "--swiper-pagination-color": "#fff",
                        }}
                        loop={images.length > 2}
                        spaceBetween={10}
                        navigation={images.length > 1}
                        thumbs={{ swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null }}
                        modules={[FreeMode, Navigation, Thumbs]}
                        className="mySwiper2"
                    >
                        
                        {images.map((imagen) => (
                            <SwiperSlide key={imagen.id}>
                                <img src={imagen.url} alt={`Imagen ${imagen.id}`} />
                            </SwiperSlide>
                        ))}
                    </Swiper>

                    <Swiper
                        onSwiper={setThumbsSwiper}
                        loop={images.length > 5}
                        spaceBetween={10}
                        slidesPerView={5}
                        freeMode={true}
                        watchSlidesProgress={true}
                        modules={[FreeMode, Navigation, Thumbs]}
                        className="mySwiper"
                    >
                        
                        {images.map((imagen) => (
                            <SwiperSlide key={imagen.id}>
                                <img 
                                    src={imagen.url} 
                                    alt={`Imagen ${imagen.id}`} 
                                    onError={(e) => {
                                        if (!e.target.dataset.triedFallback) {
                                            e.target.dataset.triedFallback = 'true';
                                            e.target.src = imagen.url
                                                ? imagen.url
                                                : "https://iieg.jalisco.gob.mx/acervo/portal/img_postlink.png";
                                        } else {                                        
                                            e.target.onerror = null;
                                            e.target.src = "https://iieg.jalisco.gob.mx/acervo/portal/img_postlink.png";
                                        }
                                    }}
                                />
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </>
            ) : null}
        </div>
    );
}
