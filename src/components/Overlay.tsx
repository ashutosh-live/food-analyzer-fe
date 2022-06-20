import { useAppSelector } from '../hooks';
import ImageLoader from './ImageLoader';
const Overlay = () => {
  const overlayStatus = useAppSelector((state) => state.overlay.overlayStatus);
  console.log(overlayStatus);

  return (
    <>
      <div className={`bg-overlay ${overlayStatus ? 'show' : ''}`}>  
      	<span>    	
          <ImageLoader
            className="imgFirst"
            name="spin.svg"
            alt=""
            title=""         
           /> 
        </span>          
      </div>
    </>
  );
};

export default Overlay;
