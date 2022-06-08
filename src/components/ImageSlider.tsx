import { useEffect, useState, memo } from 'react';
import { Carousel } from 'react-responsive-carousel';
import { Link } from 'react-router-dom';
import { useAppDispatch } from '../hooks';
import { deletePlantImage, setDefaultPlantImage } from '../slices/plantDetail';
import { PlantImage } from '../utils/types';
import ImageLoader from './ImageLoader';

interface ImageSliderProp {
  plantId: number | string;
  plantImages: PlantImage[];
}

const ImageSlider = ({
  plantId,
  plantsImages,
  handleClose,
}: ImageSliderProp) => {
  const dispatch = useAppDispatch();
  const [sliderImages, setSliderImages] = useState(plantsImages);

  //Function to delete plant image
  const deleteImage = (imageId: number) => {
    const updatedSliderImages = sliderImages.filter(
      ({ plantImageId }) => plantImageId !== imageId
    );
    dispatch(
      deletePlantImage(imageId, () => {
        if (updatedSliderImages.length > 0) {
          setSliderImages(updatedSliderImages);
        } else {
          handleClose();
        }
      })
    );
  };

  //Function to set default plant image
  const setDefaultImage = (imageId: number) => {
    const plantIdNum = +(plantId || 0);
    dispatch(setDefaultPlantImage(plantIdNum, imageId));
  };

  return (
    <div className="customModal modalOpen" id="sliderModal">
      <ImageLoader name="bg-slider.jpg" className="fixedBg" alt="" />
      <span className="closeBtn" onClick={handleClose}>
        <Link to="#">
          <ImageLoader name="close-icon.png" alt="" />
        </Link>
      </span>
      <div className="sliderSection">
        <div id="sliderMain" role="main">
          <section className="slider">
            <div id="slider" className="flexslider">
              <ul className="slides">
                <Carousel width={204} thumbWidth={167}>
                  {sliderImages?.map((plantImage) => (
                    <div key={plantImage.plantImageId}>
                      <img
                        src={`${process.env.IMAGE_PATH}${plantId}/${plantImage.filePath}`}
                        alt={plantImage.fileName}
                      />
                      <div className="tagsSet">
                        <Link
                          to="#"
                          onClick={() => deleteImage(plantImage.plantImageId)}
                        >
                          Remove
                        </Link>
                        <Link
                          to="#"
                          className="defaultBtn"
                          onClick={() =>
                            setDefaultImage(plantImage.plantImageId)
                          }
                        >
                          Set as default
                        </Link>
                      </div>
                    </div>
                  ))}
                </Carousel>
              </ul>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default ImageSlider;
