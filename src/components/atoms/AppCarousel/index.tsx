import React, { ReactNode, useEffect, useRef } from 'react';
import { Carousel, CarouselProps } from 'antd';
import { BsArrowRight, BsArrowLeft } from 'react-icons/bs';
import './index.scss';

interface IProps {
  sliders: ReactNode[];
  settings?: CarouselProps;
  onScrollToEnd?: () => void;
}
function NextArrow(props) {
  const { onClick } = props;
  return (
    <div className="arrows arrows-next" onClick={onClick}>
      <BsArrowRight />
    </div>
  );
}

function PrevArrow(props) {
  const { onClick } = props;
  return (
    <div className="arrows arrows-prev" onClick={onClick}>
      <BsArrowLeft />
    </div>
  );
}

const AppCarousel = ({ sliders, settings, onScrollToEnd }: IProps) => {
  const sliderRef = useRef(null);
  const [currentSlideEnd, setCurrentSlideEnd] = React.useState(0);

  const defaultSettings = {
    arrows: true,
    dots: false,
    speed: 500,
    infinite: true,
    slidesToShow: sliders.length < 6 ? sliders.length : 6,
    slidesToScroll: 1,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: sliders.length < 4 ? sliders.length : 4,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: sliders.length < 2 ? sliders.length : 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: sliders.length < 1 ? sliders.length : 1,
          slidesToScroll: 1,
        },
      },
    ],
    afterChange: async (current: number) => {
      const totalSlides = sliders.length;
      if (current === totalSlides - 2 && onScrollToEnd) {
        onScrollToEnd();
        setCurrentSlideEnd(current);
      }
    },
    ...settings,
  };

  useEffect(() => {
    if (sliderRef.current && currentSlideEnd) {
      sliderRef?.current?.goTo(currentSlideEnd);
    }
  }, [sliders, sliderRef]);

  return (
    <div className="slider__container">
      <Carousel ref={sliderRef} {...defaultSettings}>
        {sliders}
      </Carousel>
    </div>
  );
};

export default AppCarousel;
