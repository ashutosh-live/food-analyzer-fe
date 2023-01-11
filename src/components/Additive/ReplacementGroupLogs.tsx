import React, { useEffect, useState } from 'react';
import { Button, Modal } from 'react-bootstrap';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { getReplacementGroupLogData } from '../../slices/additiveDetail';
import TinyMCEEditor from '../Editor';
import { GridRow, ReactMultiSelectInterface, ReplacementGroupLog } from '../../utils/types';
import { MultipleSelectTag } from '../Select';

interface ReplacementGroupLogsProp {
  isShowAddLog: boolean;
  additiveId: number;
  functionality: number;
  currentEditGroup: GridRow;
  handleCancel: VoidFunction;
}

export const ReplacementGroupLogs = ({
  isShowAddLog,
  additiveId,
  functionality,
  currentEditGroup,
  handleCancel,
}: ReplacementGroupLogsProp) => {
  const dispatch = useAppDispatch();

  const {
    replacementGroupLogData,
    replacementGridData,
    replacementGroupGridData,
  } = useAppSelector((state) => state.additiveDetail);
  const replacementData: GridRow[] = replacementGridData.rowList;
  const replacementGroupData: GridRow[] = replacementGroupGridData.rowList;
  const [groupId, setGroupId] = useState<string | number>(currentEditGroup.id);
  const [state, setState] = useState<ReplacementGroupLog>(
    replacementGroupLogData
  );
  console.log(replacementData);
  console.log(currentEditGroup);
  useEffect(() => {
    console.log(additiveId);
    console.log(functionality);
    async function GetData() {
      await dispatch(getReplacementGroupLogData(additiveId, +groupId));
    }
    GetData();
  }, []);
  const handleCommentChange = (comment: string) => {
    console.log(comment);
    setState((prevState) => ({ ...prevState, comment: comment }));
  };

  const resetErrorMessage = () => {
    setState((prevState) => ({ ...prevState, commentError: '' }));
  };

  const checkValidationError = () => {
    let comment = state.comment;
    comment = comment.replace(/\n/g, '');
    comment = comment.split('<br>').join('');
    comment = comment.split('&nbsp;').join('');
    comment = comment.replace(/ style="[^"]*"/g, '');
    comment = comment.split('<p></p>').join('');
    comment = comment.split('<div></div>').join('');
    comment = comment.split('<pre></pre>').join('');
    comment = comment.split('<div></div>').join('');
    comment = comment.split('<h1></h1>').join('');
    comment = comment.split('<h2></h2>').join('');
    comment = comment.split('<h3></h3>').join('');
    comment = comment.split('<h4></h4>').join('');
    comment = comment.split('<h5></h5>').join('');
    comment = comment.split('<h6></h6>').join('');

    let error = false;
    if (comment.trim().length === 0) {
      setState((prevState) => ({
        ...prevState,
        commentError: 'comment.required',
      }));
      error = true;
    }
    return error;
  };
  const changeEvent = (event: ReactMultiSelectInterface) => {
    const { value } = event.target;
    setState((prevProps) => ({ ...prevProps, tags: value }));
  };
  console.log(state);
  return (
    <>
      <Modal
        show={isShowAddLog}
        dialogClassName="confirmation-modal replacementTagging-modal"
        onHide={handleCancel}
        animation={false}
      >
        <Modal.Header closeButton>
          <h4 className="commanHeading">
            {/* <img src={Images.PlusCircleSvg} className="me-3 " alt="" />  */}
            Add Replacement Logs
          </h4>
        </Modal.Header>
        <Modal.Body>
          <section className="main-section">
            <div className="container">
              <div className="inner-section">
                <div className="additivesList addLOgs">
                  {replacementGroupData && (
                    <>
                      <h4>
                        Replacement Group - {currentEditGroup.data.group.label}
                      </h4>
                    </>
                  )}
                  <h4>
                    {replacementGroupLogData && replacementGroupLogData.id
                      ? 'Edit Logs'
                      : 'Add Logs'}
                  </h4>
                  {!replacementGroupLogData.id ? (
                    <>
                      <div className="addTables">
                        <div className="form-outline mb-4 position-relative">
                          <label htmlFor="comments">Comments</label>
                          <TinyMCEEditor
                            value={replacementGroupLogData.comment}
                            init={{
                              height: 250,
                              menubar: false,
                              branding: false,
                              setup: (editor: any) => {
                                editor.on('focus', function (e: any) {
                                  const element = editor.getContainer();
                                  if (element) {
                                    element.style.borderColor = '#eee';
                                  }
                                });
                                editor.on('blur', function (e: any) {
                                  const element = editor.getContainer();
                                  if (element) {
                                    element.style.borderColor = 'red';
                                  }
                                });
                              },
                            }}
                            className={`error`}
                            onFocus={resetErrorMessage}
                            onBlur={checkValidationError}
                            onEditorChange={handleCommentChange}
                          />
                        </div>
                      </div>
                      <div className="form-outline mb-4 formInput">
                        <label className="form-label" htmlFor="form2Example1">
                          Tags
                        </label>
                        <div className="form-group Tag">
                          <MultipleSelectTag
                            //disabled={state.loading}
                            placeholder={'Add Tags'}
                            name={'tag'}
                            className={'multi-select-tag'}
                            onChange={changeEvent}
                            value={state.tags}
                            options={replacementTags ?? []}
                          />
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      {/* <div className="addTables addLogs">
                        <div className="commentSec">
                          Comments
                          <span
                            className="EditICOn cursor-pointer"
                            onClick={() => toggleValue('editForm')}
                            aria-hidden="true"
                          >
                            Edit
                            <img
                              src={Images.EditGreenSvg}
                              className="edit-comment"
                              alt=""
                            />
                          </span>
                        </div>

                        <ReadOnlyEditor value={state.comment} />
                        <label htmlFor="documents">Documents/Images</label>
                        {state.existingDocuments &&
                        state.existingDocuments.length ? (
                          <UploadedDocumentView
                            existingDocuments={state.existingDocuments}
                            disabled={true}
                            removeDocument={RemoveDocument}
                          />
                        ) : (
                          <div className={'mt-2 mb-4'}>
                            No Document Available.
                          </div>
                        )}

                        <label htmlFor="tags">Tags</label>

                        {state.tags && state.tags.length ? (
                          <ul className="ulTags">
                            {state.tags.map(
                              (ingredient: string, key: number) => (
                                <li key={key}>{ingredient}</li>
                              )
                            )}
                          </ul>
                        ) : (
                          <div className={'mt-2'}>No Tags Available.</div>
                        )}
                      </div> */}
                    </>
                  )}
                </div>
              </div>
            </div>
          </section>
        </Modal.Body>
        <Modal.Footer>
          <Button bsPrefix="btn btnSmall" variant="" onClick={handleCancel}>
            Cancel
          </Button>
          <Button
            bsPrefix="btn btnSmall active"
            variant=""
            //onClick={handleCancel}
          >
            Submit
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};
export default ReplacementGroupLogs;
