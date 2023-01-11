import React, { useEffect, useState } from 'react';
import { Button, Modal } from 'react-bootstrap';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../hooks';
import {
  getReplacementGroupLogData,
  getReplacementTagsData,
} from '../../slices/additiveDetail';
import TinyMCEEditor from '../Editor';
import {
  GridRow,
  ReactMultiSelectInterface,
  ReplacementGroupLog,
  UploadedDocumentViewPropInterface,
} from '../../utils/types';
import { MultipleSelectTag } from '../Select';
import { FileUploader } from 'react-drag-drop-files';
import { toastNotifyError } from '../../slices/toast';
import ImageLoader from '../ImageLoader';
import _ from 'underscore';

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
    replacementTags,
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
      await dispatch(getReplacementTagsData());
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
  const handleDocument = (files: File[]) => {
    if (files && files.length > 0) {
      const fileData = _.map(files, (file) => file);
      const fixSizeExceeded = fileData.find((data) => data.size > 10 * 1024000);
      if (fixSizeExceeded) {
        dispatch(toastNotifyError('documentUpload.exceedSizeLimit10mb'));
      }
      state.newDocuments
        ? setState((prevState) => ({
            ...prevState,
            newDocuments: [...prevState.newDocuments, ...fileData],
            documentsError: '',
          }))
        : setState((prevState) => ({
            ...prevState,
            newDocuments: [...fileData],
            documentsError: '',
          }));
    }
  };
  const RemoveDocument = (key: number, newDocument?: boolean) => {
    if (newDocument) {
      const newDocuments = [
        ...state.newDocuments
          .slice(0, key)
          .concat(...state.newDocuments.slice(key + 1)),
      ];
      setState((prevState) => ({
        ...prevState,
        newDocuments: newDocuments,
        documentsError: '',
      }));
    } else {
      const existingDocuments = [
        ...state.existingDocuments
          .slice(0, key)
          .concat(...state.existingDocuments.slice(key + 1)),
      ];
      setState((prevState) => ({
        ...prevState,
        existingDocuments: existingDocuments,
        existingDocumentDeletedIds: [...state.existingDocumentDeletedIds, key],
      }));
    }
  };

  const existingDocuments = state.existingDocuments
    ? state.existingDocuments.length
    : 0;
  const newDocuments = state.newDocuments ? state.newDocuments.length : 0;
  const documentUploaded = existingDocuments + newDocuments > 0;

  const UploadedDocumentView = (props: UploadedDocumentViewPropInterface) => {
    const {
      existingDocuments,
      newDocuments,
      removeDocument,
      disabled,
      deletedIds,
    } = props;
    return (
      <>
        <div className="docUpload">
          {existingDocuments &&
            existingDocuments.length > 0 &&
            existingDocuments.map((file: any, key: number) => {
              if (deletedIds && deletedIds.includes(file.id)) {
                return null;
              }
              return (
                <UploadedDocFile
                  onDelete={() => removeDocument(file.id)}
                  fileName={file.file}
                  image={file}
                  type={'existing'}
                  key={key}
                  disabled={disabled}
                  fileType={file.file}
                />
              );
            })}
          {newDocuments &&
            newDocuments.length > 0 &&
            newDocuments.map((file: File, key: number) => (
              <UploadedDocFile
                onDelete={() => removeDocument(key, true)}
                fileName={file.name}
                type={'new'}
                image={file}
                key={key}
                disabled={disabled}
                fileType={file.type}
              />
            ))}
        </div>
      </>
    );
  };
  const UploadedDocFile = (props: any) => {
    let { onDelete, fileName, fileType, disabled, image, type } = props;
    fileName = fileName;
    disabled = disabled;
    onDelete = onDelete;
    image = image;
    type = type;
    fileType = fileType.split('/').join('.').split('.');
    fileType = fileType[fileType.length - 1];
    return (
      <div className="docUploadInner">
        <div className="docImg">
          {!disabled && (
            <button className="removeBox" onClick={onDelete}>
              <ImageLoader name="crossGray.svg" alt="crossGray.svg" />
            </button>
          )}
          {['png', 'jpg', 'jpeg', 'webp'].includes(fileType) ? (
            <>
              {type === 'existing' ? (
                <ImageLoader name="imageFile.svg" alt={image} />
              ) : (
                <img
                  src={image ? URL.createObjectURL(image) : ''}
                  className="document-image"
                  alt={image}
                />
              )}
            </>
          ) : (
            <ImageLoader
              name={fileType === 'pdf' ? 'pdfFile.svg' : 'docFile.svg'}
              alt=""
              className="document-image"
            />
          )}
        </div>
        <span className="file-name">{fileName}</span>
      </div>
    );
  };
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
                            placeholder={'Add Tags'}
                            name={'tag'}
                            className={'multi-select-tag'}
                            onChange={changeEvent}
                            value={state.tags}
                            options={replacementTags}
                          />
                        </div>
                      </div>
                      <div className="row docS">
                        {documentUploaded && (
                          <div className="col-sm-7">
                            <label htmlFor="documents">Documents/Images</label>

                            <UploadedDocumentView
                              existingDocuments={state.existingDocuments}
                              newDocuments={state.newDocuments}
                              deletedIds={state.existingDocumentDeletedIds}
                              removeDocument={RemoveDocument}
                            />
                          </div>
                        )}
                        <div className={'col-sm-5'}>
                          <div className="form-outline mb-4 position-relative">
                            <label htmlFor="documents">Documents/Images</label>
                            <div className="dragAndDrop w-100">
                              <FileUploader
                                handleChange={handleDocument}
                                name="file"
                                multiple={true}
                                className="form-control"
                                id="formFile"
                                types={[
                                  'doc',
                                  'docx',
                                  'odt',
                                  'pdf',
                                  'rtf',
                                  'txt',
                                  'xls',
                                  'xlsx',
                                  'jpg',
                                  'jpeg',
                                  'png',
                                  'webp',
                                ]}
                              >
                                <label
                                  className="cursor-pointer  combineDocument uploadSec cursor-pointer"
                                  htmlFor="formFile"
                                >
                                  <ImageLoader
                                    name="combo.svg"
                                    alt="combo.svg"
                                  />

                                  <div>
                                    <div className="mt-2">
                                      Drag and drop documents or images
                                    </div>
                                    <div>
                                      <span className="">
                                        Extensions allowed are doc, docx, odt,
                                        pdf, rtf, txt, xls, xlsx, jpg, jpeg, png
                                        and webp.
                                      </span>
                                    </div>
                                  </div>
                                </label>
                              </FileUploader>
                            </div>
                          </div>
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
