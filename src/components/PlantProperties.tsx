import { Link } from 'react-router-dom';
const PlantProperties = ({ tabID, tabProperties }) => {
  return (
    <div className="tabsDetail-container">
      <ul className="tabsListing">
        {tabProperties.map(({ ID, Label, Type }) => {
          return (
            <li key={ID}>
              <label>{Label}</label>
              {Type == 'textarea' && (
                <textarea key={ID} name={ID} defaultValue=""></textarea>
              )}
              {Type == 'number' && (
                <ol className="pagination">
                  <li className="active">
                    <span>1</span>
                  </li>
                  <li>
                    <Link to="#">2</Link>
                  </li>
                  <li>
                    <Link to="#">3</Link>
                  </li>
                  <li>
                    <Link to="#">4</Link>
                  </li>
                  <li>
                    <Link to="#">5</Link>
                  </li>
                </ol>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default PlantProperties;
