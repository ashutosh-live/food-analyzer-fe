import { ChangeEvent, useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ImageLoader from './ImageLoader';

const ImportCsv = () => {
  const [error, setError] = useState('');
  const [file, setFile] = useState('');
  const inputFile = useRef<HTMLInputElement | null>(null);
  const drop = useRef(null);

  const navigate = useNavigate();

  const handleChooseFile = (e: Event) => {
    e.preventDefault();
    inputFile.current?.click();
  };
  const handleOnChange = async (e: ChangeEvent<HTMLInputElement>) => {
    setError('');
    const files = e.target?.files;
    console.log(files[0].type);
    if (!files) {
      setError('No files uploaded!');
    } else if (files.length > 1) {
      setError('Please select 1 file at a time.');
    } else if (files[0] && files[0].type != 'text/csv') {
      setError('only .CSV files are allowed');
    } else if (files && files.length == 1) {
      handleFilesUpload(files[0]);
    } else {
      setError('Error Uploading files');
    }
  };

  const handleFilesUpload = (inputFile: File) => {
    setTimeout(() => {
      setFile(inputFile);
      const reader = new FileReader();
      reader.onload = async ({ target }) => {
        const csvOutput = target?.result;
        const csvHeader = csvOutput
          ?.slice(0, csvOutput.indexOf('\n'))
          .split(',');
        const csvRows = csvOutput
          ?.slice(csvOutput.indexOf('\n') + 1)
          .split('\n');
        if (csvOutput) {
          navigate('/imported-data', {
            state: { file: file, csvHeader: csvHeader, csvRows: csvRows },
          });
        }
      };
      reader.readAsText(inputFile);
    }, 50);
  };

  const handleDragOver = (e: DragEvent) => {
    console.log('inside');
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: DragEvent) => {
    console.log('droppped');
    e.preventDefault();
    e.stopPropagation();
    setError('');
    const files = e.dataTransfer?.files;

    if (!files) {
      setError('No files uploaded!');
    } else if (files && files.length > 1) {
      setError('Please select 1 file at a time.');
    } else if (files[0] && files[0].type != 'text/csv') {
      setError('only .CSV files are allowed');
    } else if (files && files.length == 1) {
      handleFilesUpload(files[0]);
    } else {
      setError('Error Uploading files');
    }
  };

  useEffect(() => {
    drop.current?.addEventListener('dragover', handleDragOver);
    drop.current?.addEventListener('drop', handleDrop);

    return () => {
      drop.current?.removeEventListener('dragover', handleDragOver);
      drop.current?.removeEventListener('drop', handleDrop);
    };
  }, []);

  return (
    <ul className="rightOption">
      <li className="spaceDiv">
        <Link
          className="downloadIcon"
          to="#"
          onClick={(e) => e.preventDefault()}
        >
          <span>
            <ImageLoader className="imgFirst img-fluid" name="upload.svg" />
            <ImageLoader
              className="imghover img-fluid"
              name="upload-green.svg"
            />
          </span>
        </Link>
        <ol ref={drop} className="user-image-timeline">
          <li className="centering-line"></li>
          <li className="item-timeline">
            <div className="inner-content">
              <div className="imageDropper">
                <div className="dragDrop-img">
                  <div className="drop-uploadSec">
                    <div className="drop-uploadBtn-Sec">
                      <ul>
                        <li>
                          <div className="imageDropperNew">
                            <Link to="#" onClick={handleChooseFile}>
                              <div className="dropText">Choose File</div>
                            </Link>
                            <input
                              accept=".csv"
                              type="file"
                              ref={inputFile}
                              id="csvInputFile"
                              style={{ display: 'none' }}
                              onChange={handleOnChange}
                            />
                          </div>
                        </li>
                      </ul>
                    </div>
                    <div className="divider">
                      <span>or</span>
                    </div>
                    <div className="drop-uploadText">
                      Drag and drop
                      <br /> your CSV file here.
                    </div>
                    <div className="file-error">{error}</div>
                  </div>
                </div>
                <input
                  accept="image/*"
                  type="file"
                  style={{ display: 'none' }}
                />
              </div>
            </div>
          </li>
        </ol>
      </li>
    </ul>
  );
};

export default ImportCsv;
