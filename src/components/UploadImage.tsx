import React from 'react';
import ImageLoader from './ImageLoader';

const UploadImage = () => {
  const uploadImage = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setPlantsFormData({
      ...plantsFormData,
      [event.currentTarget.name]: event.currentTarget.value,
    });
  };
  return (
    <>
      <input
        type="file"
        multiple={true}
        id="formFile"
        style={{ display: 'none' }}
        onChange={uploadImage}
        max={5}
        accept="image/*"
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
