import { useEffect, useState } from 'react';
import Overlay from '../Overlay';
import { Modal, Button, Card } from 'react-bootstrap';
import Select from '../Select';
import { queryWeb } from '../../services/faraService';
import { Link } from 'react-router-dom';
import ImageLoader from '../ImageLoader';
import MultipleSelect from '../MultipleSelect';
import Skeleton,{SkeletonTheme} from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import '../../styles/_skeleton.scss';

const InternetResearch = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchQuerySuffix, setSearchQuerySuffix] = useState("");
  const [searchQuerySummaryMode, setSearchQuerySummaryMode] = useState("snippet");
  const [summaryPrompt, setSummaryPrompt] = useState<string | undefined>(undefined);
  const [maxResults, setMaxResults] = useState<number>(5);
  const [showModal, setShowModal] = useState(false);
  const [queryResult, setQueryResult] = useState<{ n_results: number, query: string, results: { title: string, snippet: string, summary: string, link: string }[] }>({ n_results: 0, query: "", results: [] });
  const [isWaiting, setIsWaiting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [timeTaken, setTimeTaken] = useState("");

  useEffect(() => {
    console.log(errorMessage);
  }, [errorMessage])

  useEffect(() => {
    const pref = localStorage.getItem("pref") ?? null;
    console.log(pref);

    if (pref) {
      const obj = JSON.parse(pref);
      setSummaryPrompt(obj?.summaryPrompt);
      setMaxResults(obj?.maxResults);
      setSearchQuerySuffix(obj?.searchQuerySuffix);
      setSearchQuerySummaryMode(obj?.searchQuerySummaryMode);
    }

  }, [])

  const onGoClick = async () => {
    let time1 = Date.now();
    let time2 = Date.now();
    setIsWaiting(true);
    setErrorMessage("")
    try {
      let response = await queryWeb(searchQuery, "", searchQuerySuffix, maxResults, searchQuerySummaryMode, summaryPrompt);
      if (response?.status === false) {
        setErrorMessage("Oops! Something happened! Please try again..");
      }
      setQueryResult(response);
      time2 = Date.now();
      setTimeTaken(`${(time2 - time1) / 1000}s`)
    } catch (error) {
      console.log(error);
      setErrorMessage("Oops! Something happened! Please try again..");
    } finally {
      setIsWaiting(false);
    }
  }

  const savePreferences = async () => {
    localStorage.setItem("pref", JSON.stringify({ summaryPrompt, maxResults, searchQuerySuffix, searchQuerySummaryMode }))
    setShowModal(false);
  }

  return (
    <>
      <div className="internet-container">
        <div className="internet-input">
          <input
            type="text"
            name="userURL"
            placeholder='Enter your query here'
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.currentTarget.value)}
          />
          <button className="btn-custom" disabled={isWaiting} onClick={onGoClick}>
            {
              isWaiting ? '...' : "GO"
            }
          </button>
          <br />
          <div style={{ display: 'flex' }}>
            <button className='btn-advanced-options' style={{ marginLeft: "auto" }} onClick={() => { setShowModal(true) }}>
              Advanced Options
            </button>
          </div>
          <br /><br />
              {isWaiting ? (
            <div className="skeleton-container">
            <Skeleton className="skeleton-title" />
            <Skeleton className="skeleton-text" count={4} />
          </div>
          ) : (
            errorMessage === "" && queryResult?.results?.length > 0 && (
              <div>
                <div style={{ display: 'flex' }}>
                  <h3>Search Results</h3>
                  <h6 style={{ marginLeft: 'auto' }}>Time Elapsed: {timeTaken} </h6>
                </div>
                {queryResult?.results.map((r, i) => (
                  <Card key={`card${i}`}>
                    <Card.Body>
                      <Card.Title>
                        <div style={{ display: 'flex' }}>
                          <Link to={r?.link} target='_blank'>{r?.title}</Link>
                          {r?.summary != "" &&(
                            <Link to="#" className="addBtn" style={{ marginLeft: 'auto' }} onClick={() => { alert("Adding result directly to food analyser is not available yet.") }}>
                              <span>
                                <ImageLoader
                                  className="imghover img-fluid"
                                  name="plus-green.svg"
                                  title="Add result to Food Analyzer"
                                />
                              </span>
                            </Link>
                          )}
                        </div>
                      </Card.Title>
                      <Card.Text>
                        {r?.snippet} <br /><br />
                        {r?.summary !== "" && <h5 style={{ color: '#7FB541' }}>[FARA]: {r?.summary}</h5>}
                      </Card.Text>
                    </Card.Body>
                    <Card.Body>
                      <div style={{ display: 'flex' }}>
                        <Card.Link href={r?.link} target='_blank'>{r?.link}</Card.Link>
                            {/**
                           <button style={{ marginLeft:'auto'}} onClick={() => { }}>
                              <ImageLoader className="eye-icon" name="eye.svg" title="Query from result from the whole page with AI" />
                            </button>
                           */}

                      </div>
                    </Card.Body>
                  </Card>
                ))}
              </div>
            ) || <center><h4 style={{ color: 'red' }}>{errorMessage}</h4></center>
          )}
        </div>
      </div >
      <Modal
        show={showModal}
        onHide={() => { setShowModal(false) }}
        animation={false}
      >
        <Modal.Header closeButton>
          <h3>Advanced Query Options</h3>
        </Modal.Header>
        <Modal.Body>
          <div className="replacementTagging-container">
            <ul className="replacementTagging-list">
              <li>
                <label htmlFor="max_results">Max Results</label>
                <input name='max_results' type='number' min={1} max={20} value={maxResults} onChange={(e: any) => { setMaxResults(Number(e.target.value)) }} />
              </li>
              <li>
                <label htmlFor="query_suffix">Preferred websites</label>

                <MultipleSelect
                  name="preferredWebsites"
                  selected={searchQuerySuffix.split(', ')}
                  options={[
                    { value: 'researchgate', label: 'Research Gate' },
                    { value: 'mdpi', label: 'MDPI' },
                    { value: 'ncbi', label: 'NCBI' },
                    { value: 'icar.org.in', label: 'Indian Council of Agricultural Research' },
                    { value: 'sciencedirect', label: 'Science Direct' },
                    { value: 'academia.edu', label: 'Academia.edu' },
                    { value: 'ijfsab.com', label: 'Food Science and Applied Biotechnology' },
                    { value: 'cabidigitallibrary', label: 'CABI Digital Library' },
                  ]}
                  className=""
                  onChange={(e) => { setSearchQuerySuffix(e.target.value) }}
                />

              </li>
              <li>
                <label htmlFor="summaryMode">Summarise Mode</label>
                <Select options={[
                  { value: 'none', label: 'None' },
                  { value: 'snippet', label: 'Snippet' },
                  { value: 'page_text', label: 'Page Text (Expensive and longer time)' }
                ]}
                  name={'summaryMode'}
                  value={searchQuerySummaryMode}
                  className={''}
                  onChange={(event: any) => {
                    setSearchQuerySummaryMode(event?.target?.value)
                  }} />
              </li>
              <li>
                <label htmlFor="prompt">Prompt to summarise the results</label>
                <textarea
                  name="prompt"
                  value={summaryPrompt ?? ""}
                  onChange={(e: any) => { setSummaryPrompt(e.target.value) }}
                  placeholder="Write your prompt here"
                  rows={5}
                />
              </li>
            </ul>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button bsPrefix="btn btnSmall" variant="" onClick={() => { setShowModal(false) }}>
            Cancel
          </Button>
          <Button
            bsPrefix="btn btnSmall active"
            variant=""
            onClick={() => { savePreferences() }}
          >
            Done
          </Button>
        </Modal.Footer>
        <Overlay />
      </Modal>
    </>
  );
};
export default InternetResearch;