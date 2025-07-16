import { useEffect, useState } from 'react';
import * as SmartSearchService from "../services/smartSearch";
import { hideOverlay, showOverlay } from '../slices/Overlay';
import { useAppDispatch } from '../hooks';
import { Link } from 'react-router-dom';
import ImageLoader from './ImageLoader';
const categoryOptions: { [key: string]: string[] } = {
  "Business": [
    "Competitors",
    "Field of applications",
    "Revenue",
    "Risk and challenges",
    "Regulatory and compliance",
    "Market Demand",
    "Collaborations",
    "All-Business"
  ],
  "Precision Fermentation": [
    "Basics",
    "Genetic engineering",
    "Fermentation",
    "Downstream processing",
    "Costing",
    "Value-added",
    "All-Precision Fermentation"
  ],
  "All": []
};

const questionData: { [key: string]: string[] } = {
  "Competitors": [
    "Who are the main [Competitors] in the field of [specific ingredient] with their strength and weakness, market share for [specific ingredient], strategic partnerships, price of [specific ingredient] and their recent innovations or launches. How does they differentiate its [specific ingredient] product from others in the industry?"
  ],
  "Field of applications": [
    "Which emerging industries are adopting [specific ingredient]",
    "List the primary application of [specific ingredient] along with its  niche application  that competitors are not addressing on healthcare, beauty and cosmetics and agriculture"
  ],
  "Risk and challenges": [
   "What are the key risks associated with the [specific ingredient] market, how do economic trends impact its adoption and what factors might limit the adoption of [specific ingredient] produced via precision fermentation in biotech industry? Are there supply chain risks for materials used in [specific ingredient] and how will new competition impact its market dynamics"
  ],
  "Regulatory and compliance": [
    "What are the primary regulatory requirements for producing ans selling [specific ingredient] and typical timeline for regulatory approval in different countries?",
    "How do FDA, EMA, or other regulatory bodies oversee [specific ingredient] ?",
    "What are the common regulatory challenges in bringing [specific ingredient]  to market?",
    "How do evolving regulations impact the commercialization of [specific ingredient] ?",
    "Are there any fast-track approval pathways for [specific ingredient] and how to ensure compliance with food safety, pharmaceutical, or industrial standards?",
    "What certifications (e.g., organic, non-GMO) are critical for marketing  [specific ingredient] ?"
  ],
  "Market Demand": [
    "Which industry (eg: pharmaceutical, food, beauty and cosmetics) has high demand for [specific ingredient]?",
    "Is the [specific ingredient] difficult or expensive to extract conventionally but feasible through precision fermentation?",
    "Can this [specific ingredient] be the most viable bioactive ingredient for precision fermentation based on market trends and technical feasibility?",
    "What strategies ensure long-term competitiveness in the evolving biotechnology market for this [specific ingredient]?"
  ],
  "Collaborations": [
    "Who are the leading academic or industry partners in precision fermentation R&D of [specific ingredient]?",
  "What grants or funding opportunities are available for precision fermentation projects on [specific ingredient]?",
  "What partnerships are needed for reliable sourcing of feedstocks and distribution of [specific ingredient] ?"
  ],
  "Revenue": [
    "What is the estimated annual revenue of the [specific ingredient] iwhen compared to the broader biotech sector and what is the most contributing factor for the revenue growth in the [specific ingredient] segment?"
  ],
  "Basics": [
    "What is [specific ingredient] chemically and list the best native producers, native producers with genetic modification and engineered host for the production of [specific ingredient]?",
  ],
  "Genetic engineering": [
    "List all the CRISPR or other genome editing tools used for genetic engineering for optimized and enhanced production of [specific ingredient]",
    "What are targeted genes and microorganisms used for the enhanced production of [specific ingredient]"
  ],
  "Fermentation": [
    "What is the media composition for the production of [specific ingredient] and the cost-effective, sustainable alternative carbon sources and optimal fermentation parameters for high yeild of [specific ingredient]?",
    "What is the commercial production method for [specific ingredient] and the key considerations for scaling up production of [specific ingredient] from lab to industrial scale? "
  ],
  "Downstream processing": [
    "What are the most efficient purification techniques for isolating [specific ingredient] to reduce costs and energy consumption of the downstrem processing."
  ],
  "Costing": [
      "List all the key cost drivers in precision fermentation for high quality [specific ingredient] production with maximum yield and provide the ways to minimize the cost",
      "How does the cost of producing [specific ingredient] via precision fermentation compare to traditional methods?",
      "What waste management strategies and circular economy principles can be integrated into the large-scale production of [specific ingredient]?"
  ],
  "Value-added": [
    "What emerging technologies (e.g., AI, synthetic biology,enyzme engineering) can enhance the production process of [specific ingredient]?",
    "What are the technical challenges and  contamination risks in precision fermentation of [specific ingredient]?",
    "How can the production system of [specific ingredient] be adapted to produce multiple other ingredients"
  ],
};
const summaryQuestion = "Define [specific ingredient] and provide a summary extracting key insights, including key competitors, emerging industries, niche applications, and market dynamics. Additionally, analyze potential risks associated with [specific ingredient] and explore microbial strains, targeted gene names, genetic modifications, media compositions, fermentation parameters, purification and analytical techniques, cost drivers, regulatory challenges, and emerging technologies relevant to its precision fermentation-based production and commercialization."; 
const SmartSearch = () => {
  const [inputValue, setInputValue] = useState("");
  const [suggestedQuestions, setSuggestedQuestions] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedSubCategory, setSelectedSubCategory] = useState<string | null>(null);
  const [apiResponse, setApiResponse] = useState<string | null>(null);
  const [competitorNames, setCompetitorNames] = useState<string | null>(null);
  const [allAnswers, setAllAnswers] = useState<Array<{ question: string; answer: string }>>([]);
  const [answerSummary,setAnswerSummary] = useState<string | null>(null);
  const [isAnsweringAll, setIsAnsweringAll] = useState(false);
  const dispatch = useAppDispatch();
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [startTime, setStartTime] = useState<number | null>(null);

  const handleCategoryChange = (value: string) => {
    setSelectedCategory(value);
    setSelectedSubCategory(null);
    setSuggestedQuestions([]);
    setCompetitorNames(null);
  };

  const handleSubCategoryChange = (value: string) => {
    setSelectedSubCategory(value);
    setSuggestedQuestions([]);
    setCompetitorNames(null);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInputValue(value);
    setAllAnswers([]);
    setAnswerSummary('');
    setApiResponse(null);
    setSuggestedQuestions([]);
    if (value.trim().split(/\s+/).length <= 3) {
      let questions = Array();

      if (selectedCategory == "All") {
        for (let category in questionData) {
          if (category?.toString() == "Competitors") {
            console.log(questionData[category][0])
            let quest = questionData[category][0];
            questions.push(quest);
            continue
          } else {
            questions.push(...questionData[category]);
          }
        }
      } else if (selectedSubCategory && selectedSubCategory?.toString().indexOf("ll-") > 0) {
        // categoryOptions
        let selectedCategory = selectedSubCategory?.toString().replace('All-', '')
        let allSubCategory = categoryOptions[selectedCategory];
        const allSubCategoryArr = Object.values(allSubCategory);
        for (let category in questionData) {
          if (allSubCategoryArr.includes(category)) {
            if (category?.toString() == "Competitors") {
              console.log(questionData[category][0])
              let quest = questionData[category][0];
              questions.push(quest);
              continue
            } else {
              questions.push(...questionData[category]);
            }

          }
        }
      } else if (selectedSubCategory) {
        questions = questionData[selectedSubCategory] || [];
      }
      if (questions && questions.length > 0) {
        const replacedQuestions = questions.map((q) =>
          q.replace(/\[specific ingredient\]/g, value)
        );
        setSuggestedQuestions(replacedQuestions);
      }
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
      let currentCompetitorNames = competitorNames;

      let startIndex = 0;
      let allQuestion= ' '
      if (selectedCategory === "Business" && selectedSubCategory === "Competitors" && !currentCompetitorNames) {
        // Process first question to get competitor names
        const firstQuestion = questionsToProcess[0];
        allQuestion = firstQuestion + allQuestion;
        //const firstAnswer = await fetchAnswer(firstQuestion + " provide result in tabular form");
        const firstAnswer = await fetchAnswer(firstQuestion + " include tabular format as well while answering");
        const names = parseCompetitorNames(firstAnswer);
        currentCompetitorNames = names;
        setCompetitorNames(names);
        answers.push({ question: firstQuestion, answer: firstAnswer });

        // Update remaining questions
        questionsToProcess = questionsToProcess.map((q, i) =>
          i === 0 ? q : q.replace(/\[Competitors\]/gi, names).replace(/\[specific ingredient\]/g, inputValue)
        );
        startIndex = 1;
      }

      // Process questions sequentially
      for (let i = startIndex; i < questionsToProcess.length; i++) {
        let question = questionsToProcess[i];
        allQuestion = question+ '; '+ allQuestion;
        // Replace Competitors in prompt if needed
        if (currentCompetitorNames) {
          question = question.replace(/\[Competitors\]/gi, currentCompetitorNames);
        }
        console.log(question);
        //const answer = await fetchAnswer(question + " provide result in tabular form");
        const answer = await fetchAnswer(question + " include tabular format as well while answering");
        answers.push({ question, answer });
      }
      //console.log(sumamryOfans);
      let summaryAnswer = await fetchAnswer(summaryQuestion.replace(/\[specific ingredient\]/g, inputValue));
      setAnswerSummary(summaryAnswer);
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
  const shouldShowAnswerAll = () => {
    if (suggestedQuestions.length <= 1) return false;

    const isCompetitorsScenario =
      selectedCategory === "Business" &&
      selectedSubCategory === "Competitors";

    if (isCompetitorsScenario) {
      return !!competitorNames;
    }

    return true;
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

  /**
   * Parses the API response to find the table.
   * The function looks for a separator line (e.g. a line with pipes and dashes)
   * that separates the header from the rows.
   * Then it extracts the first column (after splitting each row by "|")
   * from the subsequent rows and concatenates the values by comma.
   */
  const parseCompetitorNames = (responseText: string): string => {
    const lines = responseText.split("\n");
    let tableStartIndex = -1;

    // Find the index of the header separator row.
    for (let i = 0; i < lines.length; i++) {
      // A header separator row may look like: |--------------------------------|--------------------------------------------|...
      if (/^\|\s*-+\s*\|/.test(lines[i])) {
        tableStartIndex = i + 1;
        break;
      }
    }

    if (tableStartIndex === -1) {
      console.error("Table separator not found in the response.");
      return "";
    }

    const names: string[] = [];
    // Process rows after the header separator.
    for (let i = tableStartIndex; i < lines.length; i++) {
      const line = lines[i].trim();
      if (!line.startsWith("|")) {
        // Stop if the table appears to have ended.
        break;
      }
      // Split by "|" - first element will be empty due to the leading pipe.
      const parts = line.split("|");
      if (parts.length > 1) {
        const name = parts[1].trim();
        if (name) {
          names.push(name);
        }
      }
    }
    return names.join(", ").replace(/\*/g, "");
  };

  const handleQuestionClick = async (question: string, index: number) => {
    // When in Business -> Competitors, only the first question is initially clickable.
    if (selectedCategory === "Business" && selectedSubCategory === "Competitors") {
      if (index === 0) {
        // First question: call API, then extract company names from the table.
        // const prompt = question + " provide result in tabular form";
        const prompt = question + " include tabular format as well while answering";
        console.log("Calling API for first question:", prompt);
        try {
          dispatch(showOverlay());
          let data = await fetchAnswer(prompt);
          setApiResponse(data);
          // Extract competitor names from the table in the response.
          const names = parseCompetitorNames(data);
          setCompetitorNames(names);
          // Update remaining questions by replacing "Competitors" with the concatenated names.
          const questions = questionData["Competitors"] || [];
          const updatedQuestions = questions.map((q, i) => {
            if (i === 0) {
              return q.replace(/\[specific ingredient\]/g, inputValue);
            }
            return q.replace(/\[Competitors\]/gi, names).replace(/\[specific ingredient\]/g, inputValue);
          });
          setSuggestedQuestions(updatedQuestions);
          dispatch(hideOverlay());
        } catch (error) {
          dispatch(hideOverlay());
          console.error("Error calling API for first question:", error);
        }
      } else {
        // For subsequent questions, ensure competitorNames is available.
        if (!competitorNames) {
          console.warn("Competitor names have not been extracted yet.");
          return;
        }
        //const prompt = question + " provide result in tabular form";
        const prompt = question + " include tabular format as well while answering";
        console.log("Calling API for modified question:", prompt);
        try {
          dispatch(showOverlay());
          let data = await fetchAnswer(prompt);
          setApiResponse(data);
          dispatch(hideOverlay());
        } catch (error) {
          dispatch(hideOverlay());
          console.error("Error calling API for modified question:", error);
        }
      }
    } else {
      // For all other cases, proceed with a normal API call.
      //const prompt = question + " provide result in tabular form";
      const prompt = question + " include tabular format as well while answering";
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
  const handlePrint = () => {
    const printWindow = window.open("", "_blank");
    if (printWindow) {
      const content = `
        <html>
          <head>
            <style>
              table { border-collapse: collapse; width: 100%; }
              th, td { border: 1px solid black; padding: 8px; text-align: left; }
              th { background-color: #f2f2f2; }
            </style>
          </head>
          <body>
            <div>${parseAnswerToHTML(apiResponse || '')}</div>
          </body>
        </html>
      `;
      printWindow.document.write(content);
      printWindow.document.close();
      printWindow.print();
    }
  };
  const parseSummaryToHTML = (text: string): string => {
    const lines = text.split('\n');
    let html = '';
    let currentList: 'ul' | 'ol' | null = null;
    
    const closeCurrentList = () => {
      if (currentList) {
        html += `</${currentList}>`;
        currentList = null;
      }
    };
  
    lines.forEach(line => {
      const trimmed = line.trim();
      if (!trimmed) return;
  
      // Handle headers
      if (trimmed.startsWith('### ')) {
        closeCurrentList();
        const content = trimmed.replace('### ', '').replace(/\*\*/g, '');
        html += `<h3 style="color: #2c3e50; margin: 25px 0 15px;">${content}</h3>`;
      }
      // Handle subheaders
      else if (trimmed.startsWith('#### ')) {
        closeCurrentList();
        const content = trimmed.replace('#### ', '').replace(/\*\*/g, '');
        html += `<h4 style="color: #34495e; margin: 15px 0 10px;">${content}</h4>`;
      }
      // Handle bullet points
      else if (trimmed.startsWith('- ')) {
        const content = trimmed.replace('- ', '')
          .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
          .replace(/\*(.*?)\*/g, '<em>$1</em>');
        
        if (!currentList || currentList !== 'ul') {
          closeCurrentList();
          currentList = 'ul';
          html += '<ul style="margin: 10px 0 15px 25px;">';
        }
        html += `<li style="margin-bottom: 8px;">${content}</li>`;
      }
      // Handle numbered lists
      else if (/^\d+\.\s/.test(trimmed)) {
        const content = trimmed.replace(/^\d+\.\s/, '')
          .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
          .replace(/\*(.*?)\*/g, '<em>$1</em>');
        
        if (!currentList || currentList !== 'ol') {
          closeCurrentList();
          currentList = 'ol';
          html += '<ol style="margin: 10px 0 15px 25px;">';
        }
        html += `<li style="margin-bottom: 8px;">${content}</li>`;
      }
      // Handle regular paragraphs
      else {
        closeCurrentList();
        const content = trimmed
          .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
          .replace(/\*(.*?)\*/g, '<em>$1</em>')
          .replace(/\\n/g, '<br/>');
        html += `<p style="margin: 0 0 15px; line-height: 1.5;">${content}</p>`;
      }
    });
  
    closeCurrentList();
    return html;
  };

  const handlePrintAll = () => {
    const content = `
      <html>
        <head>
          <meta charset="UTF-8">
          <title>${inputValue} Report</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 40px; text-align: justify; line-height: 1.5;}
            h3 { color: #2c3e50; }
            table { 
              border-collapse: collapse; 
              width: 100%; 
              margin: 20px 0; 
            }
            th, td { 
              border: 1px solid #ddd; 
              padding: 8px; 
              text-align: left; 
            }
            th { 
              background-color: #f2f2f2; 
            }
            hr { margin: 30px 0; border: 0; border-top: 1px solid #eee; }
          </style>
        </head>
        <body>
          <h1>${inputValue} Report</h1>
          <div class="answer-section">
            <h2>Summary</h2>
            <div>${parseSummaryToHTML(answerSummary)}</div>
          </div>

          ${allAnswers.map((item, index) => `
            <div class="answer-section">
              <h3>Question ${index + 1}:</h3>
              <p><strong>${item.question}</strong></p>
              <div>${parseAnswerToHTML(item.answer)}</div>
            </div>
            ${index < allAnswers.length - 1 ? '<hr>' : ''}
          `).join('')}
        </body>
      </html>
    `;

    const blob = new Blob([content], { type: 'application/msword' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = inputValue+`-${new Date().toISOString().slice(0, 10)}.doc`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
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
          <li>Smart Search</li>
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
      <div className="internet-container">
        <div className="internet-input">
          {/* Main Dropdown */}
          <label>
            Category:
            <select
              value={selectedCategory || ""}
              onChange={(e) => handleCategoryChange(e.target.value)}
              className="dropdown-custom"
            >
              <option value="">Select</option>
              {Object.keys(categoryOptions).map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
         <span>     </span>
          {/* Subcategory Dropdown */}
          {selectedCategory && categoryOptions[selectedCategory] && (
            <label>
              Subcategory:
              <select
                value={selectedSubCategory || ""}
                onChange={(e) => handleSubCategoryChange(e.target.value)}
                className="dropdown-custom"
              >
                <option value="">Select</option>
                {categoryOptions[selectedCategory].map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>
          )}
          <div>
            <input
              type="text"
              value={inputValue}
              onChange={handleInputChange}
              placeholder="Enter a search term"
            /></div>
          <button
            className="btn-custom"
            onClick={searchQuery}
            disabled={inputValue.trim().split(/\s+/).length <= 3}
          >
            Search
          </button>


          <div className="internet-block">
            {suggestedQuestions.length > 0 && (
              <div>
                <ol>
                  {suggestedQuestions.map((question, index) => {
                    const isCompetitorsFirstQ =
                      selectedCategory === "Business" &&
                      selectedSubCategory === "Competitors" &&
                      index === 0;

                    const isDisabled = (
                      selectedCategory === "Business" &&
                      selectedSubCategory === "Competitors" &&
                      !competitorNames &&
                      index !== 0
                    );

                    return (
                      <li
                        key={index}
                        onClick={() => !isDisabled && handleQuestionClick(question, index)}
                        className="question-item"
                        style={{
                          color: isDisabled ? "grey" : "inherit",
                          cursor: isDisabled ? "not-allowed" : "pointer",
                        }}
                      >
                        {isCompetitorsFirstQ ? question : (
                          selectedCategory === "Business" &&
                            selectedSubCategory === "Competitors" ?
                            question.replace(/\[Competitors\]/gi, competitorNames || "Competitors") :
                            question
                        )}
                      </li>
                    );
                  })}
                </ol>
                {shouldShowAnswerAll() && (
                  <button
                    className="btn-custom"
                    onClick={handleAnswerAll}
                    disabled={isAnsweringAll}
                  >
                    {isAnsweringAll ? (`Processing... (${formatElapsedTime(elapsedSeconds)})`) : ( 'Answer All' )}
                  </button>
                )}
              </div>
            )}
          </div>

          {allAnswers.length > 0 ? (
            <div className="api-response">
              <h6>All Answers:  - Processed in {formatElapsedTime(elapsedSeconds)}</h6> All Answer may take 3-5 min.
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
              <button className="btn-custom" onClick={handlePrintAll}>
                Export as DOC
              </button>
            </div>
          ) : apiResponse && (
            <div className="api-response">
              <h6>API Response:</h6>
              <div
                className="response-content"
                dangerouslySetInnerHTML={{ __html: parseAnswerToHTML(apiResponse) }}
              />
              <div style={{ marginTop: "10px" }}>
                <button className="btn-custom" onClick={handlePrint} style={{ marginRight: "10px" }}>
                  Print
                </button>
              </div>
            </div>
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
    </div>
  );
};

export default SmartSearch;