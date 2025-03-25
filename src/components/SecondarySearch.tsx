import { useEffect, useState } from 'react';
import * as SmartSearchService from "../services/smartSearch";
import { hideOverlay, showOverlay } from '../slices/Overlay';
import { useAppDispatch } from '../hooks';
import { Link } from 'react-router-dom';
import ImageLoader from './ImageLoader';


const questionData: string[] = [
  "Generate a comprehensive technical profile for [specific ingredient] structured as four distinct tables:"+
  "Basic Properties Table (Vertical Format):"+
  "Rows: Source | Composition (list components with %/ranges) | Molecular Weight | Classification"+
  "Manufacturer Comparison Table (Horizontal Format):"+
  "Columns: Company Name | Website Link | Purity (%) | Application | Cost (₹/kg) | Manufacturing Method | Extraction Method | Purification Method | Yield | Limitations"+
  "Include 4-5 major manufacturers"+
  "Applications Table (Horizontal Format):"+
  "Columns: Industrial Application Sector | Required Purity | Cost Range (₹/kg) | Technical Limitations | Market Adoption Status"+
  "Include 5-6 key industrial uses"+
  "Challenges Table (Two Columns):"+
  "Left Column: Manufacturing Limitations"+
  "Right Column: Marketing Limitations"+
  "List 5 key points in each column"+
  "Present everything in one table without any additional text or explanations.",
];

const SmartSearch = () => {
  const [inputValue, setInputValue] = useState("");
  const [suggestedQuestions, setSuggestedQuestions] = useState<string[]>([]);
  const [apiResponse, setApiResponse] = useState<string | null>(null);
  const [allAnswers, setAllAnswers] = useState<Array<{ question: string; answer: string }>>([]);
  const [answerSummary, setAnswerSummary] = useState<string | null>(null);
  const [isAnsweringAll, setIsAnsweringAll] = useState(false);
  const dispatch = useAppDispatch();
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [startTime, setStartTime] = useState<number | null>(null);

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

    dispatch(showOverlay());
    const response = await fetchAnswer(followUpInput+ " in term of "+ inputValue );
    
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
    setAllAnswers([]);
    setAnswerSummary('');
    setApiResponse(null);
    setSuggestedQuestions([]);
    if (value.trim().split(/\s+/).length <= 3) {
      const replacedQuestions = questionData.map((q) =>
        q.replace(/\[specific ingredient\]/g, value)
      );
      setSuggestedQuestions(replacedQuestions);

    }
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
    try {
      const answers: Array<{ question: string; answer: string }> = [];
      let questionsToProcess = [...suggestedQuestions];
      // Add initial user question to history
        setConversationHistory(prev => [
          ...prev,
          { 
            type: 'user', 
            content: questionsToProcess[0], 
            timestamp: Date.now() 
          }
        ]);
      let startIndex = 0;
      let allQuestion = ' '
      for (let i = startIndex; i < questionsToProcess.length; i++) {
        const answer = await fetchAnswer(questionsToProcess[i]);
        answers.push({ question: questionsToProcess[i], answer });
        
        // Add system response to history
      ```  setConversationHistory(prev => [
          ...prev,
          { 
            type: 'system', 
            content: answer, 
            timestamp: Date.now() 
          }
        ]);```
      }
      ```
      // Process questions sequentially
      for (let i = startIndex; i < questionsToProcess.length; i++) {
        let question = questionsToProcess[i];
        allQuestion = question + '; ' + allQuestion;
        // Replace Competitors in prompt if needed
        console.log(question);
        const answer = await fetchAnswer(question);
        answers.push({ question, answer });
      }```
      setAllAnswers([...answers]);
      setApiResponse(null);
    } catch (error) {
      console.error("Error answering all questions:", error);
    } finally {
      dispatch(hideOverlay());
      setIsAnsweringAll(false);
      setStartTime(null);
    }
  };

  // Helper function to call the API and return the response data.
  const fetchAnswer = async (prompt: string): Promise<string> => {
    let params = { prompt };
    let response = await SmartSearchService.getSmartSearchData(params);
    if (response.success) {
      return response.data;
    } else {
      throw new Error("API call failed");
    }
  };


  const handleQuestionClick = async (question: string, index: number) => {
    
      // For all other cases, proceed with a normal API call.
      const prompt = question + " provide result in tabular form";
      console.log("Calling API for question:", prompt);
      try {
        dispatch(showOverlay());
        let data = await fetchAnswer(prompt);
        setApiResponse(data);
        dispatch(hideOverlay());
      } catch (error) {
        dispatch(hideOverlay());
        console.error("Error calling API:", error);
      }
    
  };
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
    let tableHtml = '<table style="border-collapse: collapse; width: 100%; margin: 20px 0;">';
    rows.forEach((row, index) => {
      const cells = row.split('|').map(cell => cell.trim().replace(/\*\*/g, '')).filter(cell => cell !== '');

      if (index === 0) {
        // Header row
        tableHtml += '<thead><tr>';
        cells.forEach(cell => {
          tableHtml += `<th style="border: 1px solid #ddd; padding: 8px; background-color: #f2f2f2;">${cell}</th>`;
        });
        tableHtml += '</tr></thead><tbody>';
      } else if (index === 1 && cells.every(cell => cell.replace(/[-\s]/g, '') === '')) {
        // Skip separator row
        return;
      } else {
        // Data row
        tableHtml += '<tr>';
        cells.forEach(cell => {
          tableHtml += `<td style="border: 1px solid #ddd; padding: 8px;">${cell}</td>`;
        });
        tableHtml += '</tr>';
      }
    });
    tableHtml += '</tbody></table>';
    return tableHtml;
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
                            {suggestedQuestions.length == 0 && (
                              <button
                                className="btn-custom"
                                onClick={searchQuery}
                                disabled={inputValue.trim().split(/\s+/).length <= 3}
                              >
                                Search
                              </button>
                            )}
                            {suggestedQuestions.length > 0 && (
                              <button
                                className="btn-custom"
                                onClick={handleAnswerAll}
                                disabled={isAnsweringAll}
                              >
                                {isAnsweringAll ? (`Processing... (${formatElapsedTime(elapsedSeconds)})`) : ('Initial Detail')}
                              </button>
                            )}
                          </li>
                        </ul>
                      </div><div className="formSection-New form-Alignment">
                        {suggestedQuestions.length > 0 && false && (
                          <div>
                            <ol>
                              {suggestedQuestions.map((question, index) => {

                                return (
                                  <li
                                    key={index}
                                    className="question-item"
                                    style={{
                                      color: "inherit",
                                      cursor: "pointer",
                                    }}
                                  >
                                    {question}
                                  </li>
                                );
                              })}
                            </ol>
                          </div>

                        )}
                      </div>
                      <div>&nbsp;</div>
                      {allAnswers.length > 0 && false ? (
                      <div className="api-response">
                        <h5>All Answers:  - Processed in {formatElapsedTime(elapsedSeconds)}</h5> All Answer may take 3-5 min.
                        {allAnswers.map((item, index) => (
                          <div key={index} style={{ marginBottom: '20px' }}>
                            <h7>Question {index + 1}:</h7>
                            <p>{item.question}</p>
                            <div
                              className="response-content"
                              dangerouslySetInnerHTML={{ __html: parseAnswerToHTML(item.answer) }}
                            />
                          </div>
                        ))}
                      </div>
                    ) : apiResponse && (
                      <div className="api-response">
                        <h6>API Response:</h6>
                        <div
                          className="response-content"
                          dangerouslySetInnerHTML={{ __html: parseAnswerToHTML(apiResponse) }}
                        />
                      </div>
                    )}
<div className="conversation-container">
  {/* Existing question/answer section */}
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
        </div>
      )}
    </div>
  ))}

  {/* Follow-up section */}
  {(conversationHistory.length > 0 || apiResponse) && (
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

export default SmartSearch;