import { useAppSelector } from '../../hooks';

const handleAdditiveClick = (rowItem: {
  id: number | string;
  data: { additiveName: { value: number; label: string } };
}) => {
  window.open(`/additives/${rowItem.data.additiveName.value}`, '_blank');
};
const OtherReplacements = () => {
  const { otherPriorReplacements } = useAppSelector(
    (state) => state.additiveDetail
  );
  return (
    <div className="additiveTable-New">
      <h3>Other Replacements</h3>
      <div
        id="other-prior-additive-data-grid"
        className="other-prior-additive-data-grid"
      >
        <div className="filterContainer">
          <div className="filterSection"></div>
          <div className="results-right-side">
            <ul className="rightOption"></ul>
          </div>
        </div>
        <div className="row">
          <div className="table-wrapper">
            <table className="table table-formating">
              <thead>
                <tr>
                  <th className=" ">Additive Name</th>
                  <th className=" ">Plant Name</th>
                  <th className=" ">Plant Part</th>
                  <th className=" ">Plant Form</th>
                  <th className=" ">Comment</th>
                  <th className=" ">Status</th>
                </tr>
              </thead>
              <tbody>
                {otherPriorReplacements &&
                  otherPriorReplacements.totalResultCount > 0 &&
                  otherPriorReplacements.rowList.map(
                    (otherPriorReplacement: any, index: number) => {
                      return (
                        <tr key={index} className="clickable ">
                          <td
                            className=""
                            onClick={() =>
                              handleAdditiveClick(otherPriorReplacement)
                            }
                          >
                            <div>
                              {otherPriorReplacement.data.additiveName.label
                                ? otherPriorReplacement.data.additiveName.label
                                : ''}
                            </div>
                          </td>
                          <td className="">
                            <div>
                              {otherPriorReplacement.data.plantName.label
                                ? otherPriorReplacement.data.plantName.label
                                : ''}
                            </div>
                          </td>
                          <td className="">
                            <div>
                              {otherPriorReplacement.data.plantPartName.label
                                ? otherPriorReplacement.data.plantPartName.label
                                : ''}
                            </div>
                          </td>
                          <td className="">
                            <div>
                              {otherPriorReplacement.data.formName.label
                                ? otherPriorReplacement.data.formName.label
                                : ''}
                            </div>
                          </td>
                          <td className="">
                            <div>
                              {' '}
                              {otherPriorReplacement.data.comment.label
                                ? otherPriorReplacement.data.comment.label
                                : ''}
                            </div>
                          </td>
                          <td className="">
                            <div>
                              {' '}
                              {otherPriorReplacement.data.status.label
                                ? otherPriorReplacement.data.status.label
                                : ''}
                            </div>
                          </td>
                        </tr>
                      );
                    }
                  )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OtherReplacements;
