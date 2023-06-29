import React, { useEffect, useState } from 'react';
import { Button, Modal } from 'react-bootstrap';
import { useAppDispatch, useAppSelector } from '../../hooks';
import {
  addReplacementGroupLog,
  getReplacementGroupLog,
  updateReplacementGroupLog,
  updateReplacementGroupStatus,
} from '../../slices/additiveDetail';
import TinyMCEEditor, { ReadOnlyEditor } from '../Editor';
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
import { Link } from 'react-router-dom';
import { hideOverlay, showOverlay } from '../../slices/Overlay';
import Overlay from '../Overlay';

interface ReplacementGroupLogsProp {
  isShowAddLog: boolean;
  additiveId: number;
  functionality: number;
  currentEditGroup: GridRow;
  handleCancel: VoidFunction;
  replacementGroupLogData: ReplacementGroupLog;
}
export const setDefaultState = (
  replacementGroupLogData: ReplacementGroupLog
) => {
  return {
    loading: false,
    comment: replacementGroupLogData ? replacementGroupLogData.comment : '',
    commentError: '',
    commentState:
      replacementGroupLogData && replacementGroupLogData.id
        ? 'existing'
        : 'new',
    tags:
      replacementGroupLogData &&
      replacementGroupLogData.additiveReplacementGroupLogsTags
        ? replacementGroupLogData.additiveReplacementGroupLogsTags.map(
            (tag) => tag.tag
          )
        : [],
    newDocuments: [],
    existingDocuments:
      replacementGroupLogData &&
      replacementGroupLogData.additiveReplacementGroupLogsFiles
        ? replacementGroupLogData.additiveReplacementGroupLogsFiles
        : [],
    existingDocumentDeletedIds: [],
    documentsError: '',
    editForm:
      replacementGroupLogData && replacementGroupLogData.id ? false : true,
    additiveId:
      replacementGroupLogData && replacementGroupLogData.additiveId
        ? replacementGroupLogData.additiveId
        : '',
    additiveReplacementGroupId:
      replacementGroupLogData &&
      replacementGroupLogData.additiveReplacementGroupId
        ? replacementGroupLogData.additiveReplacementGroupId
        : '',
    id:
      replacementGroupLogData && replacementGroupLogData.id
        ? replacementGroupLogData.id
        : '',
    replacementGroupLogId:
      replacementGroupLogData && replacementGroupLogData.id
        ? replacementGroupLogData.id
        : '',
    replacementGroupData: replacementGroupLogData,
    additiveReplacementGroupLogsFiles: [],
    additiveReplacementGroupLogsTags: [],
    isApproved: 0,
  };
};

export const ReplacementGroupLogs = ({
  isShowAddLog,
  additiveId,
  currentEditGroup,
  handleCancel,
  replacementGroupLogData,
}: ReplacementGroupLogsProp) => {
  const dispatch = useAppDispatch();

  const { replacementGridData, replacementGroupLogTags, additiveProps } =
    useAppSelector((state) => state.additiveDetail);
  const replacementData: GridRow[] = replacementGridData.rowList;
  //const replacementGroupData: GridRow[] = replacementGroupGridData.rowList;
  const [groupStatus, setGroupStatus] = useState<number>(
    replacementGroupLogData ? replacementGroupLogData.isApproved : 0
  );
  const [groupStatusTitle, setGroupStatusTitle] = useState(
    replacementGroupLogData && replacementGroupLogData.isApproved == 1
      ? 'Disapprove'
      : 'Approve'
  );
  const [state, setState] = useState<ReplacementGroupLog>(
    setDefaultState(replacementGroupLogData)
  );
  useEffect(() => {
    (async () => {
      dispatch(showOverlay());
      await setState(setDefaultState(replacementGroupLogData));
      await setState((prevProps) => ({
        ...prevProps,
        additiveId: additiveId,
        additiveReplacementGroupId: +currentEditGroup.id,
      }));
      if (replacementGroupLogData.isApproved == 1) {
        setGroupStatus(replacementGroupLogData.isApproved);
        setGroupStatusTitle('Disapprove');
      } else {
        setGroupStatus(replacementGroupLogData.isApproved);
        setGroupStatusTitle('Approve');
      }
      await dispatch(hideOverlay());
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [replacementGroupLogData]);

  const handleCommentChange = (comment: string) => {
    setState((prevState) => ({ ...prevState, comment: comment }));
  };

  const resetErrorMessage = () => {
    setState((prevState) => ({ ...prevState, commentError: '' }));
  };

  const checkValidationError = () => {
    let comment = state.comment;
    let error = false;
    if (comment != '' && comment != undefined) {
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
      comment = comment.trim();
    }

    if (comment == undefined || comment == '') {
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
        dispatch(
          toastNotifyError(
            'Document must not exceed size limit of more than 10MB'
          )
        );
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
                // <ImageLoader name="imageFile.svg" alt={image} />
                <img
                  src={`${process.env.REPLACEMENT_LOG_IMAGE_PATH}${state.replacementGroupLogId}/${fileName}`}
                  className="document-image"
                  alt={image}
                />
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

  const handleSubmit = async (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    if (!checkValidationError()) {
      dispatch(showOverlay());
      const { replacementGroupLogId, existingDocumentDeletedIds } = state;
      const formData = new FormData();
      formData.append(`tags`, state.tags.join(','));
      state.newDocuments &&
        _.map(state.newDocuments, async (imageFile: File, index: number) => {
          formData.append(`file${index + 1}`, imageFile);
        });
      formData.append('comment', state.comment);
      if (
        state.existingDocumentDeletedIds &&
        state.existingDocumentDeletedIds.length
      ) {
        formData.append('fileIds', existingDocumentDeletedIds.join(','));
      }

      if (replacementGroupLogId) {
        additiveId > 0 &&
          +currentEditGroup.id > 0 &&
          +replacementGroupLogId > 0 &&
          (await dispatch(
            updateReplacementGroupLog(
              additiveId,
              +currentEditGroup.id,
              +replacementGroupLogId,
              formData,
              async () => {
                await dispatch(
                  getReplacementGroupLog(additiveId, +currentEditGroup.id)
                );
                setState((prevState) => ({ ...prevState, editForm: false }));
              }
            )
          ));
      } else {
        additiveId > 0 &&
          +currentEditGroup.id > 0 &&
          (await dispatch(
            addReplacementGroupLog(
              additiveId,
              +currentEditGroup.id,
              formData,
              async ({ id }: any) => {
                setState((prevState) => ({
                  ...prevState,
                  editForm: false,
                  replacementGroupLogId: id,
                }));
                setGroupStatus(0);
                setGroupStatusTitle('Approve');
              }
            )
          ));
      }
      await setState((prevState) => ({ ...prevState, loading: false }));
      await dispatch(hideOverlay());
    }
  };
  const handleApprove = () => {
    const groupApprovalStatus = groupStatus == 1 ? 0 : 1;
    setGroupStatus(groupApprovalStatus);
    dispatch(
      updateReplacementGroupStatus(
        additiveId,
        +currentEditGroup.id,
        groupApprovalStatus,
        () => {
          setGroupStatusTitle(groupApprovalStatus ? 'Disapprove' : 'Approve');
        }
      )
    );
  };
  return (
    <>
      <Modal
        show={isShowAddLog}
        dialogClassName="confirmation-modal replacementTagging-modal modalHeightFix"
        onHide={handleCancel}
        animation={false}
      >
        <Modal.Header closeButton>
          <h4 className="commanHeading">
            <ImageLoader
              name="plusCircle.svg"
              className="me-3 "
              alt="plusCircle.svg"
            />
            Add Replacement Group Logs
          </h4>
        </Modal.Header>
        <Modal.Body>
          <div className="main-section-new">
            <div className="productDetail">
              <>
                <h4>
                  {additiveProps.additiveDetail.additiveName ?? 'N/A'}
                  {replacementGroupLogData && replacementGroupLogData.id}
                  {state.replacementGroupLogId && (
                    <button
                      className="btn btnSmall btnApp"
                      onClick={handleApprove}
                    >
                      {groupStatusTitle}
                    </button>
                  )}
                </h4>
              </>

              <span>
                <strong>Functionality: </strong>
                {additiveProps.additiveDetail.functionalityName ?? 'N/A'}
              </span>
              <span>
                <strong>Food Category: </strong>
                {additiveProps.additiveDetail.foodCategoryName ?? 'N/A'}
              </span>
              <span>
                <strong>Product Category: </strong>
                {additiveProps.additiveDetail.productCategoryName ?? 'N/A'}
              </span>
              <span>
                <strong>eNumber: </strong>
                {additiveProps.additiveDetail.eNumber ?? 'N/A'}
              </span>
            </div>
            <div className="additivesList">
              <h4>
                Replacement Group
                {currentEditGroup.data.group.label
                  ? ' - ' + currentEditGroup.data.group.label
                  : ''}
              </h4>
              <div className="itemList-col">
                <span>
                  <strong>Food Category: </strong>
                  {currentEditGroup.data.replacementGroupFoodCategoryStr.label
                    ? ' - ' +
                      currentEditGroup.data.replacementGroupFoodCategoryStr
                        .label
                    : 'N/A'}
                </span>
                <span>
                  <strong>Product Category: </strong>
                  {currentEditGroup.data.replacementGroupProductCategoryStr
                    .label
                    ? ' - ' +
                      currentEditGroup.data.replacementGroupProductCategoryStr
                        .label
                    : 'N/A'}
                </span>
              </div>
              <div className="smallBOx">
                <div className="prdcttext replacement-custom-2Col">
                  {replacementData &&
                    replacementData
                      .reduce((acc, rData) => {
                        const rgData = (
                          currentEditGroup.data.groupData || []
                        ).find(
                          ({ additivesPlantReplacementId }) =>
                            additivesPlantReplacementId === rData.id
                        );
                        return rgData ? [...acc, { ...rData, ...rgData }] : acc;
                      }, [])
                      .map((data: any, index: number) => {
                        return (
                          <div className="smallBOx-inner" key={index}>
                            <div className="prdctImg">
                              {data.data.plantImage.value != '' &&
                              data.data.plantImage.label != '' &&
                              data.data.plantImage.label != null ? (
                                <img
                                  src={`${process.env.IMAGE_PATH}${data.data.plantName.value}/${data.data.plantImage.label}`}
                                  alt={data.data.plantName.label}
                                />
                              ) : (
                                <ImageLoader name="image-not-available.jpg" />
                              )}
                            </div>
                            <div className="prdcttext">
                              <h6>{data.plantName}</h6>
                              <span>
                                <strong>Part of Plant: </strong>
                                {data.data.plantPart.label ?? 'N/A'}
                              </span>
                              <span>
                                <strong>Form: </strong>
                                {data.data.plantForm.label ?? 'N/A'}
                              </span>
                              <span>
                                <strong>Functionalities: </strong>
                                {data.data.functionality.label ?? 'N/A'}
                              </span>
                              <span>
                                <strong>Percentage: </strong>
                                {`${data.percentage}%`}
                              </span>
                              <span>
                                <strong>Food Category: </strong>
                                {`${data.additivePlantReplacementFoodCategory}`}
                              </span>
                              <span>
                                <strong>Product Category: </strong>
                                {`${data.additivePlantReplacementProductCategory}`}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                </div>
              </div>
            </div>
            <div className="additivesList">
              <h4>
                {replacementGroupLogData && replacementGroupLogData.id
                  ? 'Edit Logs'
                  : 'Add Logs'}
              </h4>
              {state.editForm ? (
                <>
                  <div className="addTables">
                    <div className="edit-block-div">
                      <label htmlFor="comments">Comments</label>
                      <TinyMCEEditor
                        value={state.comment}
                        init={{
                          height: 250,
                          menubar: false,
                          branding: false,
                          setup: (editor: any) => {
                            editor.on('focus', function () {
                              const element = editor.getContainer();
                              if (element) {
                                element.style.borderColor = '#eee';
                              }
                            });
                            editor.on('blur', function () {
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
                  <div className="docSection-div">
                    <div className="row">
                      {documentUploaded && (
                        <div className="col-md-6">
                          <label htmlFor="documents">Documents/Images</label>

                          <UploadedDocumentView
                            existingDocuments={state.existingDocuments}
                            newDocuments={state.newDocuments}
                            deletedIds={state.existingDocumentDeletedIds}
                            removeDocument={RemoveDocument}
                            disabled={false}
                          />
                        </div>
                      )}
                      <div className={'col-sm-6'}>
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
                                className="dummy"
                              />

                              <div>
                                <div className="mt-2">
                                  Drag and drop documents or images
                                </div>
                                <div>
                                  <span className="">
                                    Extensions allowed are doc, docx, odt, pdf,
                                    rtf, txt, xls, xlsx, jpg, jpeg, png and
                                    webp.
                                  </span>
                                </div>
                              </div>
                            </label>
                          </FileUploader>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="formInput-div">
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
                        options={replacementGroupLogTags}
                      />
                    </div>
                  </div>
                </>
              ) : (
                <div className="addTables addLogs">
                  <div className="commentSec">
                    Comments
                    <span
                      className="EditICOn cursor-pointer"
                      onClick={() => {
                        setState((prevState) => ({
                          ...prevState,
                          editForm: !state.editForm,
                        }));
                      }}
                      aria-hidden="true"
                    >
                      Edit
                      <Link
                        to=""
                        onClick={() => {
                          setState((prevState) => ({
                            ...prevState,
                            editForm: !state.editForm,
                          }));
                        }}
                      >
                        <ImageLoader
                          name="editGreen.svg"
                          alt="editGreen.svg"
                          className="edit-comment"
                        />
                      </Link>
                    </span>
                  </div>

                  <ReadOnlyEditor value={state.comment} />
                  <div className="docSection-div">
                    <label htmlFor="documents">Documents/Images</label>
                    {state.existingDocuments &&
                    state.existingDocuments.length ? (
                      <UploadedDocumentView
                        existingDocuments={state.existingDocuments}
                        disabled={true}
                        removeDocument={RemoveDocument}
                      />
                    ) : (
                      <div className={'mt-2 mb-4'}>No Document Available.</div>
                    )}

                    <label htmlFor="tags">Tags</label>

                    {state.tags && state.tags.length ? (
                      <ul className="ulTags">
                        {state.tags.map((ingredient: string, key: number) => (
                          <li key={key}>{ingredient}</li>
                        ))}
                      </ul>
                    ) : (
                      <div className={'mt-2'}>No Tags Available.</div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </Modal.Body>
        {state.editForm && (
          <Modal.Footer>
            <Button bsPrefix="btn btnSmall" variant="" onClick={handleCancel}>
              Cancel
            </Button>
            <Button
              bsPrefix="btn btnSmall active"
              variant=""
              onClick={handleSubmit}
            >
              Submit
            </Button>
          </Modal.Footer>
        )}
        <Overlay />
      </Modal>
    </>
  );
};
export default ReplacementGroupLogs;
