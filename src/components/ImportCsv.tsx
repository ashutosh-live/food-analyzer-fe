import { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import ImageLoader from './ImageLoader';

const ImportCsv = () => {
  const [error, setError] = useState('');
  const [file, setFile] = useState('');
  const inputFile = useRef<HTMLInputElement | null>(null);

  const navigate = useNavigate();

  const handleChooseFile = () => {
    inputFile.current?.click();
  };
  const handleOnChange = async (e) => {
    setError('');

    if (e.target.files.length) {
      setTimeout(() => {
        const inputFile = e.target.files[0];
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
          console.log(csvOutput);
          console.log(csvHeader);
          console.log(csvRows);
          if (csvOutput) {
            navigate('/imported-data', {
              state: { file: file, csvHeader: csvHeader, csvRows: csvRows },
            });
          }
        };
        reader.readAsText(inputFile);
      }, 50);
    } else {
      setError('Please select a CSV file');
    }
  };

  return (
    <li>
      <Link className="downloadIcon" to="#">
        <span>
          <ImageLoader className="imgFirst img-fluid" name="upload.svg" />
          <ImageLoader className="imghover img-fluid" name="upload-green.svg" />
        </span>
      </Link>
      <ol className="user-image-timeline">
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
                </div>
              </div>
              <input accept="image/*" type="file" style={{ display: 'none' }} />
            </div>
          </div>
        </li>
      </ol>
    </li>
  );
};

export default ImportCsv;
