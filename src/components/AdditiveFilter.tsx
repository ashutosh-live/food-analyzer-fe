const AdditiveFilter = () => (
  <div className="filter-listing">
    <ul className="filterType">
      <li>
        <label>Status</label>
        <select>
          <option>Select</option>
        </select>
      </li>
      <li>
        <label>Last updated by</label>
        <select>
          <option>Select</option>
        </select>
      </li>
      <li>
        <label>Assigned from:</label>
        <select>
          <option>Select</option>
        </select>
      </li>
      <li>
        <label>Assigned to:</label>
        <select>
          <option>Select</option>
        </select>
      </li>
      <li className="bigCol">
        <label>Due date:</label>
        <input type="text" name="" placeholder="From date" />
        <input type="text" name="" placeholder="To date" />
      </li>
      <li>
        <label>Source</label>
        <select>
          <option>Select</option>
        </select>
      </li>
    </ul>
  </div>
);
export default AdditiveFilter;
