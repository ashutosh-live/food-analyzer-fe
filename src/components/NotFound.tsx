import { Link } from 'react-router-dom';

const NotFound = () => (
  <>
    Maybe the page you are looking for has been removed, or you typed in the
    wrong URL
    <Link to="/">Back to Home?</Link>
  </>
);

export default NotFound;
