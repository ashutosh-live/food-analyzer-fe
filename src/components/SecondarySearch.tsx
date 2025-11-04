import { useEffect, useState } from 'react';
import * as SmartSearchService from "../services/smartSearch";
import { hideOverlay, showOverlay } from '../slices/Overlay';
import { useAppDispatch } from '../hooks';
import { Link } from 'react-router-dom';
import ImageLoader from './ImageLoader';
import { fi, tr } from 'date-fns/locale';
import { getSearchTerms, getSummarizeResults } from '../services/smartSearch';


const questionData: string =
  "Generate a comprehensive technical profile for [specific ingredient] structured as four distinct tables:" +
  "Basic Properties Table (Vertical Format):" +
  "Rows: Source | Composition (list components with %/ranges) | Molecular Weight | Classification" +
  "Manufacturer Comparison Table (Horizontal Format):" +
  "Columns: Company Name | Website Link | Purity (%) | Application | Cost (₹/kg) | Manufacturing Method | Extraction Method | Purification Method | Yield | Limitations" +
  "Include 4-5 major manufacturers" +
  "Applications Table (Horizontal Format):" +
  "Columns: Industrial Application Sector | Required Purity | Cost Range (₹/kg) | Technical Limitations | Market Adoption Status" +
  "Include 5-6 key industrial uses" +
  "Challenges Table (Two Columns):" +
  "Left Column: Manufacturing Limitations" +
  "Right Column: Marketing Limitations" +
  "List 5 key points in each column" +
  "Present everything in one table without any additional text or explanations." +
  "One more table, one and only one table with only one column with all the source link used to get above information."+
  "One table to identify the organism with highest yield of [specific ingredient]." +
  "One table to identify simple media components which are cost effective and widely available for [specific ingredient]." +
  "One table to identify simplest purification and analysis methods for [specific ingredient].";
// Add factor questions array
const factorQuestions = [
  "Identify the organism with the highest yield of [specific ingredient]?",
  "What simple media components are cost-effective and widely available for [specific ingredient]?",
  "What are the simplest purification and analysis methods for [specific ingredient]?"
];
const questions = [ "Generate a comprehensive technical profile for [specific ingredient], organized into five structured tables as described below:",
  "** Basic Properties Table (Vertical Format):",
 "            Columns: Source | Composition (list components with % or ranges) | Molecular Weight | Classification",
 "** Manufacturer Comparison Table:" ,
  "            Columns: Company Name | Website Link | Purity (%) | Application | Cost (₹/kg) | Manufacturing Method | Extraction Method | Purification Method | Yield | Limitations" ,
  "Include details for 4–5 major manufacturers." ,
  "** Applications Table:" ,
  "            Columns: Industrial Application Sector | Required Purity | Cost Range (₹/kg) | Technical Limitations | Market Adoption Status" ,
  "Include 5–6 key industrial applications." ,
"** Challenges Table (Two Columns):" ,
"            Left Column: Manufacturing Limitations, Right Column: Marketing Limitations" ,
"List 5 key points under each column" ,
"**  Source Links Table with only one column with all the source link used to get above information.",
"** Organism Yield Table to identify the organism with the highest yield of [specific ingredient].",
"** Simple Media Components Table to identify simple media components which are cost effective and widely available for [specific ingredient].",
"** Purification and Analysis Methods Table to identify simplest purification and analysis methods for [specific ingredient]."
];

const SecondarySearch = () => {
  const [inputValue, setInputValue] = useState("");
  const [suggestedQuestion, setSuggestedQuestion] = useState('');
  const [showQuestion, setShowQuestion] = useState<string[]>([]);
  const [showFactorQuestion, setShowFactorQuestion] = useState<string[]>([]);
  const [apiResponse, setApiResponse] = useState<string | null>(null);
  const [initialAnswer, setInitialAnswer] = useState<string | null>(null);
  const [answerSummary, setAnswerSummary] = useState<string | null>(null);
  const [isAnsweringAll, setIsAnsweringAll] = useState(false);
  const dispatch = useAppDispatch();
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [startTime, setStartTime] = useState<number | null>(null);
  const [sources, setSources] = useState<string[]>([]);
  const [factorAnswers, setFactorAnswers] = useState<string[]>([]);
  const [isProcessingFactors, setIsProcessingFactors] = useState(false);
  const [summaryContent, setSummaryContent] = useState<string | null>(null);
  const [isGeneratingSummary, setIsGeneratingSummary] = useState(false);

  // Progress messages for background API calls
  const [progressMessages, setProgressMessages] = useState<string[]>([]);
  // Search terms loaded on component mount (objects with id and search_term)
  const [searchTermsList, setSearchTermsList] = useState<Array<{ id: number | string; search_term: string }>>([]);

  // Load search terms on mount
  useEffect(() => {
    const loadSearchTerms = async () => {
      try {
        dispatch(showOverlay());
        // call getSearchTerms with empty params; some service implementations expect (params, config)
        const resp = await SmartSearchService.getSearchTerms({}, '');
        if (resp && resp.success) {
          // resp.data may be an array of objects like { id, search_term }
          console.log("Loaded search terms:", resp.data);
          if (Array.isArray(resp.data)) {
            const terms = resp.data.map((item: any, idx: number) => {
              console.log("Processing search term item:", item);
              return {
                id: item?.id ,
                search_term: item?.search_term
              };
            });
            setSearchTermsList(terms);
          } else {
            setSearchTermsList([]); 
          }
        } else {
          console.warn('getSearchTerms returned unexpected response', resp);
        }
      } catch (err) {
        console.error('Error loading search terms:', err);
      } finally {
        dispatch(hideOverlay());
      }
    };
    loadSearchTerms();
  }, [dispatch]);

  // Add new state variables
  const [followUpInput, setFollowUpInput] = useState('');
  const [conversationHistory, setConversationHistory] = useState<Array<{
    type: 'user' | 'system',
    content: string,
    timestamp: number
  }>>([]);

  // Add follow-up handler
  const handleFollowUp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!followUpInput.trim()) return;

    try {
      // Add user question to history
      setConversationHistory(prev => [
        ...prev,
        { type: 'user', content: followUpInput, timestamp: Date.now() }
      ]);

      // clear previous progress messages
      setProgressMessages([]);
      dispatch(showOverlay());
      const response = await fetchAnswer(followUpInput + " in term of " + inputValue);

      // Add system response to history
      setConversationHistory(prev => [
        ...prev,
        { type: 'system', content: response, timestamp: Date.now() }
      ]);

    } catch (error) {
      console.error('Error handling follow-up:', error);
    } finally {
      setFollowUpInput('');
      dispatch(hideOverlay());
    }
  };
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInputValue(value);
    setInitialAnswer(null);
    setAnswerSummary('');
    setApiResponse(null);
    setSuggestedQuestion('');
    setShowQuestion([]);
    const replacedQuestion = questionData.replace(/\[specific ingredient\]/g, value);
    const replacedShowQuestion =  questions.map((q) =>
          q.replace(/\[specific ingredient\]/g, value)
        );
    setSuggestedQuestion(replacedQuestion);
    setShowQuestion(replacedShowQuestion);
  };
 
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isAnsweringAll && startTime !== null) {
      interval = setInterval(() => {
        const seconds = Math.floor((Date.now() - startTime) / 1000);
        setElapsedSeconds(seconds);
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isAnsweringAll, startTime]);
  const formatElapsedTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs.toString().padStart(2, '0')}s`;
  };

  const handleAnswerAll = async () => {
    dispatch(showOverlay());
    setIsAnsweringAll(true);
    setStartTime(Date.now());
    setElapsedSeconds(0);
    setSources([]); // Reset sources on new request
    setProgressMessages([]);
    try {
      const answer = await fetchAnswer(suggestedQuestion);
      // Extract sources from each answer
      const foundSources = extractSources(answer);
      setSources(prev => Array.from(new Set([...prev, ...foundSources])));

      setInitialAnswer(answer);
      setApiResponse(null);
    } catch (error) {
      console.error("Error answering all questions:", error);
    } finally {
      dispatch(hideOverlay());
      setIsAnsweringAll(false);
      setStartTime(null);
    }
  };

  // Add source extraction function
  const extractSources = (text: string): string[] => {
    const sourceRegex = /\| (www\..+?\.com)\s*\|/g;
    const matches = [];
    let match;
    while ((match = sourceRegex.exec(text)) !== null) {
      matches.push(match[1]);
    }
    return Array.from(new Set(matches));
  };
  // Helper function to call three parallel APIs, then a final aggregator API with combined results.
  const fetchAnswer = async (prompt: string): Promise<string> => {
    // Prepare params for three parallel calls. We add a small modifier so backend can route differently if needed.
    let params = { prompt };
    
    // Clear previous progress and start fresh
    setProgressMessages(prev => [...prev, `Starting three calls to get answers`]);

    try {
      // Start three calls and attach progress updates when each resolves/fails
      const pA = SmartSearchService.getSmartSearchDataByAgent(params, 'chatGpt'  )
        .then((r) => {
          setProgressMessages(prev => [...prev, 'chatGpt api completed']);
          return r;
        })
        .catch((e) => {
          setProgressMessages(prev => [...prev, 'chatGpt api failed']);
          throw e;
        });

      const pB = SmartSearchService.getSmartSearchDataByAgent(params, 'deepSeek')
        .then((r) => {
          setProgressMessages(prev => [...prev, 'deepSeek api completed']);
          return r;
        })
        .catch((e) => {
          setProgressMessages(prev => [...prev, 'deepSeek api failed']);
          throw e;
        });

      const pC = SmartSearchService.getSmartSearchDataByAgent(params, 'claude')
        .then((r) => {
          setProgressMessages(prev => [...prev, 'claude api completed']);
          return r;
        })
        .catch((e) => {
          setProgressMessages(prev => [...prev, 'claude api failed']);
          throw e;
        });

      // Wait for all three
      const [resA, resB, resC] = await Promise.all([pA, pB, pC]);

      // Basic validation
      if (!resA || !resB || !resC) {
        setProgressMessages(prev => [...prev, 'One of the parallel API calls returned an empty response']);
        throw new Error('One of the parallel API calls failed or returned no response');
      }
      if (!resA.success || !resB.success || !resC.success) {
        const errs = [resA, resB, resC].map(r => (r && r.message) || 'unknown').join(' | ');
        setProgressMessages(prev => [...prev, `Parallel API error(s): ${errs}`]);
        throw new Error('Parallel API errors: ' + errs);
      }

      setProgressMessages(prev => [...prev, 'All parallel calls completed. Calling final aggregator...']);

      // Combine results (keep original data shape). Backend can accept this aggregated payload.
      const finalParams = {
        prompt,
        gptAnswer: resA.data,
        deepSeekAnswer: resB.data,
        claudeAnswer: resC.data,
        searchTerm: inputValue
      };

      // Call final/aggregator API. We reuse getSmartSearchData with a `final` flag so existing service layer can route it.  JSON.stringify(
      const finalResp = await SmartSearchService.getSummarize(finalParams);

      if (finalResp && finalResp.success) {
        setProgressMessages(prev => [...prev, 'Final aggregation successful']);
        return finalResp.data;
      } else {
        setProgressMessages(prev => [...prev, 'Final aggregation failed']);
        throw new Error('Final aggregation API failed');
      }
    } catch (err: any) {
      console.error('fetchAnswer error:', err);
      setProgressMessages(prev => [...prev, `Error: ${err?.message || err}`]);
      throw err;
    }
    finally {
      setIsProcessingFactors(false);
      setProgressMessages([]);
    }
  };

  // Add factor determination handler
  const handleDetermineFactors = async () => {
    if (!inputValue) return;

    setIsProcessingFactors(true);
    try {
      // clear previous progress messages
      setProgressMessages([]);
      const replacedShowQuestion =  questions.map((q) =>
          q.replace(/\[specific ingredient\]/g, inputValue)
        );
    setShowFactorQuestion(replacedShowQuestion);
      const answers = [];
      for (const question of factorQuestions) {
        const formattedQuestion = question.replace(/\[specific ingredient\]/g, inputValue);
        const answer = await fetchAnswer(formattedQuestion);
        answers.push(answer);
      }
      setFactorAnswers(answers);
    } catch (error) {
      console.error("Error determining factors:", error);
    } finally {
      //setIsProcessingFactors(false);
    }
  }
  const searchQuery = async () => {
    console.log("Calling API for searchQuery:", inputValue);
    try {
      let params = { prompt: inputValue };
      let response = await SmartSearchService.getSmartSearchData(params);
      if (response.success) {
        setApiResponse(response.data);
      }
    } catch (error) {
      console.error("Error calling API:", error);
    }
  };

  // When a saved search term is clicked: populate input and fetch summarized results
  const handleSelectSearchTerm = async (searchId: Number | string) => {
    // clear previous data
    setInitialAnswer(null);
    setApiResponse(null);
    setProgressMessages(prev => [...prev, `Fetching summary for search id "${searchId}"`]);
    try {
      dispatch(showOverlay());
      const resp = await SmartSearchService.getSummarizeResults({ searchId: searchId });
      if (resp && resp.success) {
        console.log("Received summarize results for searchId", searchId, ":", resp.data[0].answer);
        setInitialAnswer(resp.data[0].answer);
      } else {
        console.warn('getSummarizeResults returned unexpected response', resp);
      }
    } catch (err) {
      console.error('Error fetching summarize results:', err);
    } finally {
      dispatch(hideOverlay());
      setProgressMessages([]);
    }
  };

  const parseAnswerToHTML = (text: string): string => {
    const lines = text.split('\n');
    let html = '';
    let inTable = false;
    let tableRows: string[] = [];

    for (const line of lines) {
      const trimmedLine = line.trim();
      if (trimmedLine.startsWith('|')) {
        if (!inTable) {
          inTable = true;
          tableRows = [];
        }
        tableRows.push(line);
      } else {
        if (inTable) {
          html += convertTableToHTML(tableRows);
          tableRows = [];
          inTable = false;
        }
        html += `${line}<br/>`;
      }
    }

    if (inTable) {
      html += convertTableToHTML(tableRows);
    }

    return html;
  };

const convertTableToHTML = (rows: string[]): string => {
  let tableHtml = '';
  let inTable = false;
  let tableLength = 0;
  rows.forEach((row, index) => {
    const trimmedRow = row.trim();

    // Rule: rows surrounded by ** denote table name
    const tableNameMatch = trimmedRow.match(/^\*\*(.+)\*\*$/);
    if (tableNameMatch) {
      // Close previous table if open
      if (inTable) {
        tableHtml += '</tbody></table>';
        inTable = false;
      }
      const tableName = tableNameMatch[1].trim();
      console.log("Detected table name:", tableName);
      tableHtml += `<h3 style="margin-top: 20px;">${tableName}</h3>`;
      return;
    }

    // Start new table if not already inside one
    if (!inTable) {
      tableLength = 0;
      tableHtml += '<table style="border-collapse: collapse; width: 100%; margin: 10px 0;">';
      inTable = true;
      
    }

    const cells = trimmedRow
      .split('|')
      .map(cell => cell.trim())
      .filter(cell => cell !== '');

    if (index === 0) {
      tableLength = trimmedRow.split('|').length -1;
      // Header row
      //tableHtml += '<thead><tr>';
      let isTableStarted=true;
      let addCell='';
      cells.forEach(cell => {
        
        
        if(cell.match(/^\*\*(.+)\*\*$/)){
          tableHtml += '<h3 style="margin-top: 10px;border: 1px solid #ddd; padding: 8px; background-color: #f2f2f2;">' + cell.replaceAll("**","") + '</h3>';
          addCell='<th style="border: 1px solid #ddd; padding: 8px; background-color: #f2f2f2;">--</th>';
        }else{
          
          if(isTableStarted){
            tableHtml +='<thead><tr>';
            isTableStarted=false;
          }
          if(addCell!==''){
            tableHtml += addCell+'<th style="border: 1px solid #ddd; padding: 8px; background-color: #f2f2f2;">' + cell + '</th>'; 
            addCell='';
          }else{
            tableHtml += '<th style="border: 1px solid #ddd; padding: 8px; background-color: #f2f2f2;">' + cell + '</th>'; 
          }
         
        }
      });
      tableHtml += '</tr></thead><tbody>';
    } else if (index === 1 && cells.every(cell => cell.replace(/[-\s]/g, '') === '')) {
      // Skip markdown separator row
      return;
    } else {
      // Data rows
      tableHtml += '<tr>';
       if(tableLength != trimmedRow.split('|').length -1){
        tableHtml += '<td style="border: 1px solid #ddd; padding: 8px;">--</td>';
       }
      cells.forEach(cell => {
         if(cell.match(/^\*\*(.+)\*\*$/)){
          tableHtml += `<td style="border: 1px solid #ddd; padding: 8px; background-color: #f2f2f2;">${cell.replaceAll("**","")}</td>`;
         }else{
          tableHtml += `<td style="border: 1px solid #ddd; padding: 8px;">${cell}</td>`;
         }
        
      });
      tableHtml += '</tr>';
    }
  });

  if (inTable) {
    tableHtml += '</tbody></table>';
  }

  return tableHtml;
};


  // Add this function to collect all questions
  const getAllQuestions = () => {
    const questions = [];

    // Add initial question
    if (suggestedQuestion) {
      questions.push(suggestedQuestion.replace(/\[specific ingredient\]/g, inputValue));
    }

    // Add follow-up questions
    const followUps = conversationHistory
      .filter(entry => entry.type === 'user')
      .map(entry => entry.content);
    questions.push(...followUps);

    // Add factor questions
    const factorQs = factorQuestions.map(q =>
      q.replace(/\[specific ingredient\]/g, inputValue)
    );
    questions.push(...factorQs);

    return questions;
  };
  // Modified summary generation
  const generateSummary = async () => {
    const allQuestions = getAllQuestions();

    if (allQuestions.length === 0) return;

    setIsGeneratingSummary(true);
    try {
      const summaryPrompt = `Generate a comprehensive executive summary based on these questions:
    ${allQuestions.join('\n')}
    
    Please provide a structured summary including:
    1. Key properties and classifications
    2. Manufacturing landscape overview
    3. Main applications and market potential
    4. Technical challenges and limitations
    5. Key insights from supplementary analyses`;

      const summary = await fetchAnswer(summaryPrompt);
      setSummaryContent(summary);
    } catch (error) {
      console.error("Error generating summary:", error);
    } finally {
      setIsGeneratingSummary(false);
    }
  };

  const printAllSections = async () => {
    const printWindow = window.open("", "_blank");
    if (!printWindow) return;
  
    try {
      // Generate summary based on questions
      const allQuestions = [
        suggestedQuestion.replace(/\[specific ingredient\]/g, inputValue),
        ...conversationHistory.filter(e => e.type === 'user').map(e => e.content),
        ...factorQuestions.map(q => q.replace(/\[specific ingredient\]/g, inputValue))
      ];
  
      const summaryPrompt = `Generate an executive summary answering these key questions:
      ${allQuestions.join('\n')}
      
      Structure the summary with:
      1. Key Properties Overview
      2. Manufacturing Landscape
      3. Main Applications
      4. Technical Challenges
      5. Critical Insights`;
  
      const summaryContent = await fetchAnswer(summaryPrompt);
  
      // Build print content
      let printContent = `
        <html>
          <head>
            <title>Full Report: ${inputValue}</title>
            <style>
              body { font-family: Arial, sans-serif; margin: 25px; }
              h2 { color: #2c3e50; border-bottom: 2px solid #eee; padding-bottom: 10px; }
              h3 { color: #34495e; margin-top: 30px; }
              table { border-collapse: collapse; width: 100%; margin: 20px 0; }
              th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
              th { background-color: #f2f2f2; }
              .section { margin-bottom: 40px; }
              .source-list { columns: 2; }
            </style>
          </head>
          <body>
            <h2>Comprehensive Analysis Report: ${inputValue}</h2>
            <div class="summary-section">
              <h3>Executive Summary</h3>
              ${parseAnswerToHTML(summaryContent)}
            </div>
      `;
  
      // Add Initial Answer
      if (initialAnswer) {
        printContent += `
          <div class="section">
            <h3>Detailed Technical Profile</h3>
            ${parseAnswerToHTML(initialAnswer)}
          </div>
        `;
      }
  
      // Add Conversation History
      if (conversationHistory.length > 0) {
        printContent += `
          <div class="section">
            <h3>Follow-up Analysis</h3>
            ${conversationHistory.map((entry, index) => `
              <div class="conversation-entry">
                <h4>${entry.type === 'user' ? 'Question' : 'Answer'} ${index + 1}:</h4>
                ${parseAnswerToHTML(entry.content)}
              </div>
            `).join('')}
          </div>
        `;
      }
  
      // Add Factor Analysis
      if (factorAnswers.length > 0) {
        printContent += `
          <div class="section">
            <h3>Critical Factor Analysis</h3>
            ${factorAnswers.map((answer, index) => `
              <div class="factor-entry">
                <h4>Factor ${index + 1}:</h4>
                ${parseAnswerToHTML(answer)}
              </div>
            `).join('')}
          </div>
        `;
      }
  
      // Add Sources
      if (sources.length > 0) {
        printContent += `
          <div class="section">
            <h3>Reference Sources</h3>
            <div class="source-list">
              <ul>
                ${sources.map(source => `
                  <li><a href="https://${source}" target="_blank">${source}</a></li>
                `).join('')}
              </ul>
            </div>
          </div>
        `;
      }
  
      printContent += `</body></html>`;
      
      printWindow.document.write(printContent);
      printWindow.document.close();
      printWindow.print();
    } catch (error) {
      console.error("Error generating print content:", error);
      printWindow.close();
    }
  };
    return (


      <div className="container-fluid">
        <div className="row">
          <div className="col-xs-12 col-sm-12 col-md-12 col-lg-12 col-xl-12">
            <div className="top-breadcrumb-header">
              <ul className="breadcrumb-div">
                <li>
                  <Link to={'/plants'}>
                    <ImageLoader
                      className="imgFirst img-fluid"
                      name="home.svg"
                      alt=""
                      title=""
                    />
                  </Link>
                </li>
                <li>Secondary Search</li>
              </ul>

            </div>
          </div>
        </div>
        <div >
          <div className="full-left-panel-tabs">
            <div className="fixed-left-panel">
              <nav>
                <div className="nav nav-tabs" id="nav-tab" role="tablist">
                  {/* Left panel: recent/search terms fetched on mount */}
                        <div className="left-search-terms" style={{marginBottom: 12}}>
                          <h6 style={{margin: '0 0 8px 0'}}>Saved search terms</h6>
                          {searchTermsList && searchTermsList.length > 0 ? (
                            <ul style={{margin: 0, paddingLeft: 18}}>
                              {searchTermsList.map((Searchterm, idx) => (
                                <li key={Searchterm.id } style={{marginBottom: 6}}>
                                  <button type="button" className="btn-link" onClick={() => handleSelectSearchTerm(Searchterm.id)} >
                                    {Searchterm.search_term}
                                  </button>
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <div style={{color: '#888'}}>No saved search terms</div>
                          )}
                        </div>
                </div>
              </nav>
            </div>
            <div className="fixed-right-panel">
              <div className="tab-content" >
                <div className="row">
                  <div className="plantsParts-container">
                    <div className="add-functionalities plantsParts-container">
                      <div className="formListing-block">
                       
                        <div className="formSection-New form-Alignment">

                          <ul className="formListing">

                            <li className="topAlign">
                              <input
                                type="text"
                                value={inputValue}
                                onChange={handleInputChange}
                                placeholder="Enter a search term"
                              /></li>
                          </ul>
                          <ul className="formListing action-btn">
                            <li>
                              {inputValue.trim().split(/\s+/).length > 3 && (
                                <button
                                  className="btn-custom"
                                  onClick={searchQuery}
                                  disabled={inputValue.trim().split(/\s+/).length <= 3}
                                >
                                  Search
                                </button>
                              )}
                              {suggestedQuestion.length > 0 && inputValue.trim().split(/\s+/).length <= 3 && (
                                <button
                                  className="btn-custom"
                                  onClick={handleAnswerAll}
                                  disabled={isAnsweringAll}
                                >
                                  {isAnsweringAll ? (`Processing... (${formatElapsedTime(elapsedSeconds)})`) : ('Initial Detail')}
                                </button>
                              )}
                            </li>
                            <li>
                              {initialAnswer &&
                                <div className="print-all-container">
                                  <button
                                    className="btn-custom"
                                    onClick={printAllSections}
                                    disabled={isGeneratingSummary}
                                  >
                                    {isGeneratingSummary ? 'Generating Report...' : 'Print Full Report'}
                                  </button>
                                </div>
                              }
                            </li>
                          </ul>
                          
                        </div>
                        <div>{/* Progress messages for background API work */}
                          {//                                  <li key={i} style={{fontSize: '0.95rem'}}>{m}</li>

                          progressMessages.length > 0 && (
                            
                            <div style={{marginTop: 10, padding: 10, border: '1px dashed #ccc', borderRadius: 6, background: '#fafafa'}}>
                              <strong>Background progress:</strong>
                              <ul style={{margin: '8px 0 0 16px'}}>
                                {progressMessages.map((m, i) => (
                                  <h3 style={{marginTop: 20}}>{m}</h3>
                                ))}
                              </ul>
                            </div>
                          )}  </div>
                        <div> 
                          {showQuestion.length > 0 && (
                            <ol>
                              {showQuestion.map((question, index) => {
                                return (
                                  <li
                                      key={index}
                                      className="question-item">
                                      {question}
                                    </li>
                                );
                                })}

                              </ol> )}
                        </div>
                        <div>&nbsp;</div>
                        {initialAnswer ? (

                          <div className="api-response">
                            <h5>Initial Answer:  - Processed in {formatElapsedTime(elapsedSeconds)}</h5>
                            <div className="response-content" dangerouslySetInnerHTML={{ __html: parseAnswerToHTML(initialAnswer) }} />
                          </div>
                        ) : apiResponse && (
                          <div className="api-response">
                            <h6>API Response:</h6>
                            <div className="response-content" dangerouslySetInnerHTML={{ __html: parseAnswerToHTML(apiResponse) }} />
                          </div>
                        )}
                        <div>
                          {/* Existing question/answer section class =. conversation-container*/}
                          {showFactorQuestion.length > 0 && (
                            <ol>
                              {showFactorQuestion.map((question, index) => {
                                return (
                                  <li
                                      key={index}
                                      className="question-item">
                                      {question}
                                    </li>
                                );
                                })}

                              </ol> )}
                          {conversationHistory.map((entry, index) => (
                            <div key={index} className={`conversation-bubble ${entry.type}`}>
                              {entry.type === 'user' ? (
                                <div className="user-question">
                                  <strong>You:</strong> {entry.content}
                                </div>
                              ) : (
                                <div className="system-response">
                                  <div
                                    dangerouslySetInnerHTML={{
                                      __html: parseAnswerToHTML(entry.content)
                                    }}
                                  />
                                  <button
                                    key={`print-${index}`}

                                    onClick={() => {
                                      const printContent = `
          <html>
            <head>
              <style>
                body { font-family: Arial, sans-serif; margin: 20px; }
                table { border-collapse: collapse; width: 100%; }
                th, td { border: 1px solid #ddd; padding: 8px; }
                th { background-color: #f2f2f2; }
              </style>
            </head>
            <body>
              ${parseAnswerToHTML(entry.content)}
            </body>
          </html>
        `;
                                      const printWindow = window.open("", "_blank");
                                      if (printWindow) {
                                        printWindow.document.write(printContent);
                                        printWindow.document.close();
                                        printWindow.print();
                                      }
                                    }}
                                  >
                                    Print Section
                                  </button>
                                </div>

                              )}
                            </div>
                          ))}
                          {/* Add factor answers display */}
                          {factorAnswers.length > 0 && (
                            <div className="api-response">
                              
                              <h5>Key Factor Analysis</h5>
                              {factorAnswers.map((answer, index) => (
                                <div key={index} className="response-content">
                                  <h6>Factor {index + 1}:</h6>
                                  <div dangerouslySetInnerHTML={{ __html: parseAnswerToHTML(answer) }} />
                                </div>
                              ))}
                            </div>
                          )}

                          {/* Follow-up section */}
                          {(conversationHistory.length > 0 || initialAnswer || apiResponse) && (
                            <span>
                              <form className="follow-up-form" onSubmit={handleFollowUp}>
                                <input
                                  type="text"
                                  value={followUpInput}
                                  onChange={(e) => setFollowUpInput(e.target.value)}
                                  placeholder="Type your follow-up question..."
                                />
                                <button
                                  type="submit"
                                  className="btn-custom"
                                  disabled={!followUpInput.trim()}
                                >
                                  Ask Follow-up
                                </button>
                              </form>
                              <ul className="formListing action-btn">
                                <li id='determine-factors-btn'>
                                  {/*(initialAnswer || apiResponse) && (
                                    <button onClick={handleDetermineFactors} disabled={isProcessingFactors}>
                                      { 'Determine Factors' //isProcessingFactors ? 'Analyzing...' : 'Determine Factors'
                                      }
                                    </button>
                                  )*/ }
                                </li>
                              </ul>
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>


    );
  };

  export default SecondarySearch;