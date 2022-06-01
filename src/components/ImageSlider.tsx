import { Carousel } from 'react-responsive-carousel';
import { Link } from 'react-router-dom';

const ImageSlider = () => {
  return (
    <div className="customModal" id="sliderModal">
      <img src="img/bg-slider.jpg" className="fixedBg" alt="" />
      <span className="closeBtn">
        <img src="img/close-icon.png" alt="" />
      </span>
      <div className="sliderSection">
        <div id="sliderMain" role="main">
          <section className="slider">
            <div id="slider" className="flexslider">
              <ul className="slides">
                <Carousel width={204} showArrows={false} thumbWidth={58}>
                  {plantsData.plantsImages?.map((plantImage) => (
                    <li key={nanoid()}>
                      <img
                        src={`${process.env.IMAGE_PATH}${plantsData.id}/${plantImage.filePath}`}
                        alt={plantImage.fileName}
                      />
                      <div className="tagsSet">
                        <Link to="javascript:void(0)">Remove</Link>
                        <Link to="javascript:void(0)" className="defaultBtn">
                          Set as default
                        </Link>
                      </div>
                    </li>
                  ))}
                </Carousel>
              </ul>
            </div>
            <div id="carousel" className="flexslider">
              <ul className="slides">
                <li>
                  <img src="img/slider-1.jpg" />
                </li>
                <li>
                  <img src="img/slider-2.jpg" />
                </li>
                <li>
                  <img src="img/slider-3.jpg" />
                </li>
                <li>
                  <img src="img/slider-4.jpg" />
                </li>
                <li>
                  <img src="img/slider-5.jpg" />
                </li>
              </ul>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
export default ImageSlider;
