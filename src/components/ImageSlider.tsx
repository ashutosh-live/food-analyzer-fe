import { Carousel } from 'react-responsive-carousel';
import UploadImage from './UploadImage';

const ImageSlider = () => {
  return (
    <div className="">
      <UploadImage />
      <div className="plants-bigPhoto">
        <Carousel width={100}>
          <div>
            <img src={Slider1} />
          </div>
          <div>
            <img src={Slider1} />
          </div>
          <div>
            <img src={Slider1} />
          </div>
          <div>
            <img src={Slider1} />
          </div>
          <div>
            <img src={Slider1} />
          </div>
        </Carousel>
      </div>
      <div className="plants-thumbnail">
        <div className="flexslider carousel">
          <ul className="slides">
            {/* <li>
                              <ImageLoader name="slider-2.jpg" />
                            </li>
                            <li>
                              <ImageLoader name="slider-2.jpg" />
                            </li>
                            <li>
                              <ImageLoader name="slider-2.jpg" />
                            </li> */}
          </ul>
        </div>
      </div>
    </div>
  );
};
export default ImageSlider;
