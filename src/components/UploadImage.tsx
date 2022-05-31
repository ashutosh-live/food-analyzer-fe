import React from 'react';
import { Link } from 'react-router-dom';
import Slider1 from '../assets/slider-1.jpg';
import ImageLoader from './ImageLoader';

const UploadImage = () => {
  const uploadImage = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    event.currentTarget.value;
  };

  return (
    <>
      <input
        type="file"
        multiple={false}
        id="formFile"
        style={{ display: 'none' }}
        onChange={uploadImage}
      />
      <label className="addBtn" htmlFor="formFile">
        <ImageLoader
          className="imgFirst img-fluid"
          name="plus.svg"
          alt=""
          title=""
        />
        <ImageLoader
          className="imghover img-fluid"
          name="plus-green.svg"
          alt=""
          title=""
        />
      </label>
    </>
  );
};
export default UploadImage;
