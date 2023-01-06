import React from 'react';

const AddReplacementGroup = () => {
  alert('I am herew');
  return (
    <>
      <div>
        {/* <h4 className="d-flex align-items-center">
          <img src={Images.PlusCircleSvg} className="me-3 " alt="" /> {title}
        </h4> */}

        <div className="form-outline formInput">
          <label className="form-label fmtBold" htmlFor="form2Example1">
            Group Name
          </label>
          <div className="groupName">
            <input
              type="text"
              id="groupName"
              name="groupName"
              className={true ? ' groupField-Input error' : 'groupField-Input'}
              value=""
              onChange={(e) => console.log('I am in', e)}
            />
            {/* <MessageAlertDiv message={errorMessage} type="error" /> */}
          </div>
        </div>
      </div>
    </>
  );
};

export default AddReplacementGroup;
