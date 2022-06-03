import { Link } from 'react-router-dom';
import ImageLoader from './ImageLoader';

const NotFound = () => (
  <section className="middle-wrapper">
    <div className="pageNot-Found">
      <h3>Page not found!</h3>
      <Link to="#">
        <ImageLoader name="left-arrow-white.svg" />
        Back to home
      </Link>
    </div>
    <div className="page404-image">
      <ImageLoader name="page-not-found.png" />
    </div>
  </section>
);

export default NotFound;
