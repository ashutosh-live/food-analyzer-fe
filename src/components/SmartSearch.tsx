import { useState } from "react";
import * as SmartSearchService from "../services/smartSearch";
import { hideOverlay, showOverlay } from '../slices/Overlay';
import { useAppDispatch } from '../hooks';

const categoryOptions: { [key: string]: string[] } = {
  Business: [
    "Competitors",
    "Field of applications",
    "Revenue",
    "Risk and challenges",
    "Regulatory and compliance",
    "Market Demand",
    "Collaborations",
  ],
  "Precision Fermentation": [
    "Basics",
    "Genetic engineering",
    "Fermentation",
    "Downstream processing",
    "Costing",
    "Value-added",
  ],
};

const questionData: { [key: string]: string[] } = {
  "Basics": [
    "What is [specific compound] chemically and list the best native producers, native producers with genetic modification and engineered host for the production of [specific compound]?",
  ],
  "Genetic engineering": [
    "List all the CRISPR or other genome editing tools used for genetic engineering for optimized and enhanced production of [specific compound]"
  ],
  "Fermentation": [
    "What are the cost-effective, sustainable feedstocks, alternative carbon sources and optimal fermentation parameters for high yeild of [specific compound]?",
    "What are the key considerations for scaling up production of [specific compound] from lab to industrial scale? "
  ],
  "Downstream processing": [
    "What are the most efficient purification techniques for isolating [specific compound] to reduce costs and energy consumption of the downstrem processing."
  ],
  "Costing": [
    "List all the key cost drivers in precision fermentation for high quality [specific compound] production with maximum yield and provide the ways to minimize the cost",
    "How does the cost of producing [specific compound] via precision fermentation compare to traditional methods?",
    "What waste management strategies and circular economy principles can be integrated into the large-scale production of [specific compound]?"
  ],
  "Value-added": [
    "What emerging technologies (e.g., AI, synthetic biology) can enhance the production process?",
    "What are the common technical challenges and contamination risks in precision fermentation of [specific compound]?",
    "How can the production system be adapted to produce multiple other compounds"
  ],
  "Competitors": [
    "Who are the main competitors in the field of [specific compound]?",
    "What are the strengths and weaknesses of Competitors in the market of [specific compound]?",
    "How does Competitors differentiate its biotechnology product from others in the industry?",
    "What is the market share of Competitors in the [specific compound] category?",
    "What are recent innovations or launches by Competitors?",
    "What strategic partnerships or collaborations has Competitors entered into?",
    "How does Competitors price its products compared to its competitors?"
  ],
  "Field of applications": [
    "Which emerging industries are adopting [specific compound]",
    "List the primary application of [specific compound] along with its niche application for [specific compound] that competitors are not addressing and its application in healthcare, beauty and cosmetics and agriculture"
  ],
  "risk and challenges": [
    "What are the key risks associated with the [specific compound] market, how do economic trends impact its adoption and what factors might limit the adoption of [specific compound] produced via precision fermentation in biotech industry?",
    "Are there supply chain risks for materials used in [specific compound] and how will new competition impact its market dynamics "
  ],
  "regulatory and compliance": [
    "What are the primary regulatory requirements for producing and selling [specific compound] and typical timeline for regulatory approval in different countries?",
    "How do FDA, EMA, or other regulatory bodies oversee [specific compound] ?",
    "What are the common regulatory challenges in bringing [specific compound] to market?",
    "How do evolving regulations impact the commercialization of [specific compound] ?",
    "Are there any fast-track approval pathways for [specific compound] and how to ensure compliance with food safety, pharmaceutical, or industrial standards?",
    "What certifications (e.g., organic, non-GMO) are critical for marketing [specific compound] ?"
  ],
  "Market Demand": [
    "Which industry (eg: pharmaceutical, food, beauty and cosmetics) has high demand for [specific compound]?",
    "Is the [specific compound] difficult or expensive to extract conventionally but feasible through precision fermentation?",
    "Can this [specific compound] be the most viable bioactive compound for precision fermentation based on market trends and technical feasibility?",
    "What strategies ensure long-term competitiveness in the evolving biotechnology market for this [specific compound]?"
  ],
  "Collaboraions": [
    "Who are the leading academic or industry partners in precision fermentation R&D of [specific compound]?",
    "What grants or funding opportunities are available for precision fermentation projects on [specific compound]?",
    "What partnerships are needed for reliable sourcing of feedstocks and distribution of [specific compound] ?"
  ],
  "Revenue": [
    "What is the estimated annual revenue of the [specific compound] when compared to the broader biotech sector, and what is the most contributing factor for the revenue growth in the [specific compound] segment?"
  ],
};

const SmartSearch = () => {
  const [inputValue, setInputValue] = useState("");
  const [suggestedQuestions, setSuggestedQuestions] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedSubCategory, setSelectedSubCategory] = useState<string | null>(null);
  const [apiResponse, setApiResponse] = useState<string | null>(null);
  // This state stores the concatenated company names extracted from the table
  const [competitorNames, setCompetitorNames] = useState<string | null>(null);
  const dispatch = useAppDispatch();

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

    // Only process replacement if a subcategory is selected and the input has 3 or fewer words
    if (selectedSubCategory && value.trim().split(/\s+/).length <= 3) {
      const questions = questionData[selectedSubCategory] || [];
      const replacedQuestions = questions.map((q) =>
        q.replace(/\[specific compound\]/g, value)
      );
      setSuggestedQuestions(replacedQuestions);
    } else {
      setSuggestedQuestions([]);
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
        const prompt = question + " provide result in tabular form";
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
              return q.replace(/\[specific compound\]/g, inputValue);
            }
            return q.replace(/Competitors/gi, names).replace(/\[specific compound\]/g, inputValue);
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
        const prompt = question + " provide result in tabular form";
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

  const handlePrint = () => {
    const printWindow = window.open("", "_blank");
    if (printWindow) {
      printWindow.document.write(`<pre>${apiResponse}</pre>`);
      printWindow.document.close();
      printWindow.print();
    }
  };

  return (
    <section className="middle-wrapper">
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
        
      </div>

      <div className="internet-block">
        {suggestedQuestions.length > 0 && (
          <ol>
            {suggestedQuestions.map((question, index) => {
              // For Business/Competitors:
              // Before competitorNames are extracted, only index 0 is clickable.
              // Once competitorNames is available, all questions become clickable.
              const isDisabled =
                selectedCategory === "Business" &&
                selectedSubCategory === "Competitors" &&
                !competitorNames &&
                index !== 0;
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
                  {question}
                </li>
              );
            })}
          </ol>
        )}
      </div>

      {apiResponse && (
        <div className="api-response">
          <h6>API Response:</h6>
          <textarea
            className="response-textarea"
            value={apiResponse}
            readOnly
          ></textarea>
          <div style={{ marginTop: "10px" }}>
            <button className="btn-custom" onClick={handlePrint} style={{ marginRight: "10px" }}>
              Print
            </button>
          </div>
        </div>
      )}
    </div>
    </section>
  );
};

export default SmartSearch;
