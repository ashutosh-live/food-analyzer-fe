import { useState } from 'react';

const Internet = () => {
  const [userURL, setUserURL] = useState('');

  return (
    <div className="internet-container">
      <div className="internet-block">
        <ul className="internet-list">
          <li><a className="active" href="#">test 123</a></li>
          <li><a href="#">test 456</a></li>
          <li><a href="#">test 789110</a></li>
        </ul>
      </div>
      <div className="internet-input">
        <input
          type="text"
          name="commonName"
          value={userURL}
          onChange={(e) => setUserURL(e.currentTarget.value)}
        />
        <button class="btn-custom" onClick={() => window.open(userURL)}>Try Me</button>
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
