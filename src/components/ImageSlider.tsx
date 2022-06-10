import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Carousel } from 'react-responsive-carousel';

import { ImageData } from '../utils/types';
import ImageLoader from './ImageLoader';

interface ImageSliderProp {
  sliderID: number | string;
  imagesList: ImageData[];
  handleClose: VoidFunction;
}

const ImageSlider = ({
  sliderID,
  imagesList,
  handleClose,
  handleDeleteImage,
  handleDefaultImageChange,
}: ImageSliderProp) => {
  const [sliderImages, setSliderImages] = useState<ImageData[]>(imagesList);
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);

  useEffect(() => {
    if (selectedImageIdx === sliderImages.length) {
      setSelectedImageIdx(sliderImages.length - 1);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sliderImages]);

  //Function to delete image
  const deleteImage = (updatedImageId: number) => {
    const updatedSliderImages = sliderImages.filter(
      ({ imageId }) => imageId !== updatedImageId
    );
    handleDeleteImage(updatedImageId, () => {
      if (updatedSliderImages.length > 0) {
        setSliderImages(updatedSliderImages);
      } else {
        handleClose();
      }
    });
  };

  //Function to set default image
  const setDefaultImage = (updatedImageId: number, imageData: ImageData) => {
    const updatedSliderImages = [
      imageData,
      ...sliderImages.filter(({ imageId }) => imageId !== updatedImageId),
    ];
    handleDefaultImageChange(updatedImageId, updatedSliderImages, () => {
      if (updatedSliderImages.length > 0) {
        setSelectedImageIdx(0);
        setSliderImages(updatedSliderImages);
      } else {
        handleClose();
      }
    });
  };

  const updateSelectedImage = (index: number) => {
    if (selectedImageIdx !== index) setSelectedImageIdx(index);
  };

  return (
    <div className="customModal modalOpen" id="sliderModal">
      <ImageLoader name="bg-slider.jpg" className="fixedBg" alt="" />
      <span className="closeBtn" onClick={handleClose}>
        <Link to="#">
          <ImageLoader name="close-circle-icon.png" alt="" />
        </Link>
      </span>
      <div className="sliderSection">
        <div id="sliderMain" role="main">
          <section className="slider">
            <div id="slider" className="flexslider">
              <ul className="slides">
                <Carousel
                  width={204}
                  thumbWidth={167}
                  selectedItem={selectedImageIdx}
                  onChange={updateSelectedImage}
                >
                  {sliderImages?.map((imageData, index) => (
                    <div key={`${imageData.imageId}-${index}`}>
                      <img
                        src={`${process.env.IMAGE_PATH}${sliderID}/${imageData.filePath}`}
                        alt={imageData.fileName}
                      />
                      {index === 0 && (
                        <div className="tagsHeader">
                          <div className="tagsStar">
                            <ImageLoader
                              name="star-hover.svg"
                              alt=""
                              className="imgHover"
                            />
                            <ImageLoader
                              name="star-plane.svg"
                              alt=""
                              className="imgFirst"
                            />
                          </div>
                          {/* <div className="tagsClose">
                            <ImageLoader
                              name="closeblack.svg"
                              alt=""
                              className="imgFirst"
                            />
                            <ImageLoader
                              name="close-red.svg"
                              alt=""
                              className="imgHover"
                            />
                          </div> */}
                        </div>
                      )}
                      <div className="tagsSet">
                        <Link
                          to="#"
                          onClick={() => deleteImage(imageData.imageId)}
                        >
                          Remove
                        </Link>
                        {index !== 0 && (
                          <Link
                            to="#"
                            className="defaultBtn"
                            onClick={() =>
                              setDefaultImage(imageData.imageId, imageData)
                            }
                          >
                            Set as default
                          </Link>
                        )}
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
