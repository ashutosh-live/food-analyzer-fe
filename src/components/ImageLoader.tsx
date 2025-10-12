import { IMAGE_CATEGORY } from '../utils/types';

const getImageEndpoint = (category: IMAGE_CATEGORY) => {
  switch (category) {
    case IMAGE_CATEGORY.AVATAR64:
      return '/avatars/size_64';
    case IMAGE_CATEGORY.AVATAR128:
      return '/avatars/size_128';
    case IMAGE_CATEGORY.AVATAR256:
      return '/avatars/size_256';
    default:
      return '';
  }
};

type ImageLoaderProps = {
  name?: string;
  category?: IMAGE_CATEGORY;
  className?: string;
  alt?: string;
  title?: string;
  height?: string | number;
  width?: string | number;
};
const ImageLoader = ({
  name,
  category = IMAGE_CATEGORY.OTHERS,
  className = '',
  alt = '',
  title = '',
  height,
  width,
}: ImageLoaderProps) => {
  if (!name || name === '') return <div />;
  if(height || width){
    const src = require(`../assets/images${getImageEndpoint(category)}/${name}`);
    return <img src={src} className={className} alt={alt} title={title} height={height} width={width} />;
  }

  const src = require(`../assets/images${getImageEndpoint(category)}/${name}`);
  return <img src={src} className={className} alt={alt} title={title} />;
};

export default ImageLoader;
