import { useAppSelector } from '../hooks';

const Overlay = () => {
  const overlayStatus = useAppSelector((state) => state.overlay.overlayStatus);
  console.log(overlayStatus);

  return (
    <>
      <div className={`bg-overlay ${overlayStatus ? 'show' : ''}`}></div>
    </>
  );
};

export default Overlay;
