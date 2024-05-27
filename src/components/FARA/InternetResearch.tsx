import { useEffect, useState } from 'react';
import Overlay from '../Overlay';
import { Modal, Button, Card } from 'react-bootstrap';
import Select from '../Select';
import { queryWeb } from '../../services/faraService';
import { Link } from 'react-router-dom';
import ImageLoader from '../ImageLoader';
import MultipleSelect, { OptionType, ReactMultiSelectInterface } from '../MultipleSelect';
import Skeleton, { SkeletonTheme } from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

const InternetResearch = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchQuerySuffix, setSearchQuerySuffix] = useState("");
  const [selectedPreferredWebsites, setSelectedPreferredWebsites] = useState<OptionType[]>([]);
  const [searchQuerySummaryMode, setSearchQuerySummaryMode] = useState("snippet");
  const [summaryPrompt, setSummaryPrompt] = useState<string | undefined>(undefined);
  const [maxResults, setMaxResults] = useState<number>(5);
  const [showModal, setShowModal] = useState(false);
  const [queryResult, setQueryResult] = useState<{ n_results: number, query: string, results: { title: string, snippet: string, summary: string, link: string }[] }>({ n_results: 0, query: "", results: [] });
  const [isWaiting, setIsWaiting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [timeTaken, setTimeTaken] = useState("");
  const [searchSummary, setSearchSummary] = useState<{ title: string, text: string, link: string } | null>(null);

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
      setSelectedPreferredWebsites(obj?.selectedPreferredWebsites || []);
    }

  }, [])
  useEffect(() => {
    const suffix = selectedPreferredWebsites.map(option => option.value).join(' ');
    setSearchQuerySuffix(suffix);
  }, [selectedPreferredWebsites]);

  const onGoClick = async () => {
    let time1 = Date.now();
    setIsWaiting(true);
    setErrorMessage("")
    setSearchSummary(null); // Reset search summary 
    try {
      let response = await queryWeb(searchQuery, "", searchQuerySuffix, maxResults, searchQuerySummaryMode, summaryPrompt);
      if (response?.status === false) {
        setErrorMessage("Oops! Something happened! Please try again..");
      } else {
        setQueryResult(response);
        setSearchSummary({
          title: "Search Summary",
          text: "This is a dummy summary text for the search query. It provides a brief overview of the results.",
          link: "#"
        });
      }
      let time2 = Date.now();
      setTimeTaken(`${(time2 - time1) / 1000}s`);
    } catch (error) {
      console.log(error);
      setErrorMessage("Oops! Something happened! Please try again..");
    } finally {
      setIsWaiting(false);
    }
  }

  const savePreferences = () => {
    localStorage.setItem("pref", JSON.stringify({ summaryPrompt, maxResults, selectedPreferredWebsites, searchQuerySummaryMode, searchQuerySuffix }));
    setShowModal(false);
  };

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
        </div>
      </div>
      {isWaiting ? (
        <SkeletonTheme baseColor="#DCDCDC" highlightColor="#444">
          {/* Skeleton loading for search summary */}
          <div style={{ marginBottom: '20px' }}>
            <Card style={{ maxWidth: '700px' }}>
              <Card.Body>
                <Card.Title>
                  <Skeleton height={20} />
                </Card.Title>
                <Card.Text>
                  <Skeleton count={4} />
                </Card.Text>
              </Card.Body>
            </Card>
          </div>
          {/* Skeleton loading for search results heading and time elapsed */}
          
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
            <Skeleton height={20} width={200} />
            <Skeleton width={50} />
          </div>
          {/* Skeleton loading for each card */}
          {[...Array(5)].map((_, i) => (
            <Card key={i}>
              <Card.Body>
                <Card.Title>
                  <Skeleton height={20} />
                </Card.Title>
                <Card.Text>
                  <Skeleton count={4} />
                </Card.Text>
              </Card.Body>
            </Card>
          ))}
        </SkeletonTheme>
      ) : (
        <div>
          {searchSummary && (
            <div style={{ marginBottom: '20px' }}>
              <Card style={{ maxWidth: '700px' }}>
                <Card.Body>
                  <Card.Title>{searchSummary.title}</Card.Title>
                  <Card.Text>{searchSummary.text}</Card.Text>
                  <Card.Link href={searchSummary.link} target="_blank">Read more</Card.Link>
                </Card.Body>
              </Card>
            </div>
          )}
          {queryResult?.n_results > 0 && (
            <>
              <div style={{ display: 'flex' }}>
                <h3>Search Results</h3>
                <h6 style={{ marginLeft: 'auto' }}>Time Elapsed: {timeTaken}</h6>
              </div>
              {queryResult.results.map((r, i) => (
                <Card key={`card${i}`}>
                  {isWaiting ? (
                    <SkeletonTheme baseColor="gray" highlightColor="#444">
                      <Skeleton height={100} count={1} />
                      <Skeleton height={80} count={1} />
                      <Skeleton height={30} count={1} />
                    </SkeletonTheme>
                  ) : (
                    <Card.Body>
                      <Card.Title>
                        <div style={{ display: 'flex' }}>
                          <Link to={r?.link} target='_blank'>{r?.title}</Link>
                          {r?.summary !== "" && (
                            <Link to="#" className="addBtn" style={{ marginLeft: 'auto' }} onClick={() => { alert("Adding result directly to food analyzer is not available yet.") }}>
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
                  )}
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
            </>
          )}
          {errorMessage !== "" && <center><h4 style={{ color: 'red' }}>{errorMessage}</h4></center>}
        </div>
      )}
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
                  selected={selectedPreferredWebsites}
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
                  onChange={(event: ReactMultiSelectInterface) => {
                    setSelectedPreferredWebsites(event.target.value);
                  }}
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