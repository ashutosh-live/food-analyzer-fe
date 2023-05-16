import { useEffect, useState } from 'react';
import { INTERNET_MENU } from '../utils/constants';
import { Link } from 'react-router-dom';
import { hotjar } from 'react-hotjar';
import { useAppSelector } from '../hooks';
const Internet = () => {
  const [userURL, setUserURL] = useState('');
  const { userDetails } = useAppSelector((state) => state.auth);

  useEffect(() => {
    hotjar.initialize(
      Number(process.env.HOTJAR_hjid),
      Number(process.env.HOTJAR_hjsv)
    );
    if (hotjar.initialized()) {
      console.log(process.env.HOTJAR_hjid);
      console.log(process.env.HOTJAR_hjsv);
      console.log(hotjar);
      hotjar.identify('USER_ID', { userProperty: userDetails?.firstName });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <div className="internet-container">
      <div className="internet-block">
        <ul className="internet-list">
          {INTERNET_MENU.map((obj) => {
            return (
              <li key={obj.ID}>
                <Link className="" to="#" onClick={() => window.open(obj.ID)}>
                  {obj.LABEL}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
      <div className="internet-input">
        <input
          type="text"
          name="userURL"
          value={userURL}
          onChange={(e) => setUserURL(e.currentTarget.value)}
        />
        <button className="btn-custom" onClick={() => window.open(userURL)}>
          GO
        </button>
        {/* {iframeURL && (
          <iframe
            src={iframeURL}
            height="500"
            width="500"
            title="testing"
            sandbox="allow-same-origin"
            referrerPolicy="same-origin"
          />
        )} */}
      </div>
    </div>
  );
};
export default Internet;
