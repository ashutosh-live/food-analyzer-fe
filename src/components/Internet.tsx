import { useState } from 'react';

const Internet = () => {
  const [userURL, setUserURL] = useState('');

  return (
    <div>
      <input
        type="text"
        name="commonName"
        value={userURL}
        onChange={(e) => setUserURL(e.currentTarget.value)}
      />
      <button onClick={() => window.open(userURL)}>Try Me</button>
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
  );
};
export default Internet;
