import { useState } from "react";
import * as SmartSearchService from "../services/smartSearch";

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
  "Genetic engineering": ["List all the CRISPR or other genome editing tools used for genetic engineering for optimized and enhanced production of [specific compound]"],
  "Fermentation":["What are the cost-effective, sustainable feedstocks,alternative carbon sources and optimal fermentation parameters for high yeild of [specific compound]?",
                "What are the key considerations for scaling up production of [specific compound] from lab to industrial scale? "],
  "Downstream processing":["What are the most efficient purification techniques for isolating [specific compound] to reduce costs and energy consumption of the downstrem processing."],
  "Costing":["List all the key cost drivers in precision fermentation for high quality [specific compound] production with maximum yield and provide the ways to minimize the cost",
  "How does the cost of producing [specific compound] via precision fermentation compare to traditional methods?",
  "What waste management strategies and circular economy principles can be integrated into the large-scale production of [specific compound]?"],
  "Value-added":["What emerging technologies (e.g., AI, synthetic biology) can enhance the production process?",
          "What are the common technical challenges and  contamination risks in precision fermentation of [specific compound]?",
            "How can the production system be adapted to produce multiple other compounds"],
  "Competitors":["Comparative table with main competitors in the field of [specific compound] with their strength and weakness, market share for [specific compound], strategic partnerships and the price of [specifc compound] offered by the company."],
  "Field of applications":["Which emerging industries are adopting [specific compound]",
                          "List the primary application of [specific compound] along with its  niche application for [specific compounds] that competitors are not addressing and its application in healthcare, beauty and cosmetics and agriculture"],
  "risk and challenges":["What are the key risks associated with the [specific ingredient] market, how do economic trends impact its adoption and what factors might limit the adoption of [specific ingredient] produced via precision fermentation in biotech industry?",
                  "Are there supply chain risks for materials used in [specific ingredient] and how will new competition impact its market dynamics "],
  "regulatory and compliance":["What are the primary regulatory requirements for producing ans selling [specific ingredient] and typical timeline for regulatory approval in different countries?",
                                "How do FDA, EMA, or other regulatory bodies oversee [specific ingredient] ?",
                                "What are the common regulatory challenges in bringing [specific ingredient]  to market?",
                                "How do evolving regulations impact the commercialization of [specific ingredient] ?",
                                "Are there any fast-track approval pathways for [specific ingredient] and how to ensure compliance with food safety, pharmaceutical, or industrial standards?",
                                "What certifications (e.g., organic, non-GMO) are critical for marketing  [specific ingredient] ?"],
  "Market Demand":["Which industry (eg: pharmaceutical, food, beauty and cosmetics) has high demand for [specific compound]?",
                    "Is the [specific compound] difficult or expensive to extract conventionally but feasible through precision fermentation?",
                    "Can this [Specific compound] be the most viable bioactive compound for precision fermentation based on market trends and technical feasibility?",
                    "What strategies ensure long-term competitiveness in the evolving biotechnology market for this [Specific compound]?"],
  "Collaboraions":["Who are the leading academic or industry partners in precision fermentation R&D of [specific compound]?",
                  "What grants or funding opportunities are available for precision fermentation projects on [specific compounds]?",
                  "What partnerships are needed for reliable sourcing of feedstocks and distribution of [specific compounds] ?"],
  "Revenue": [
    "What is the estimated annual revenue of the [specific ingredient] when compared to the broader biotech sector, and what is the most contributing factor for the revenue growth in the [specific ingredient] segment?",
  ],
};

const SmartSearch = () => {
  const [inputValue, setInputValue] = useState("");
  const [suggestedQuestions, setSuggestedQuestions] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedSubCategory, setSelectedSubCategory] = useState<string | null>(null);
  const [apiResponse, setApiResponse] = useState<string | null>(null);

  const handleCategoryChange = (value: string) => {
    setSelectedCategory(value);
    setSelectedSubCategory(null);
    setSuggestedQuestions([]);
  };

  const handleSubCategoryChange = (value: string) => {
    setSelectedSubCategory(value);
    setSuggestedQuestions([]);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInputValue(value);

    if (selectedSubCategory && value.trim().split(/\s+/).length <= 3) {
      const questions = questionData[selectedSubCategory] || [];
      const replacedQuestions = questions.map((q) =>
        q.replace(/\[.*?\]/g, value)
      );
      setSuggestedQuestions(replacedQuestions);
    } else {
      setSuggestedQuestions([]);
    }
  };

  const handleQuestionClick = async (question: string) => {
    question = question + " provide result in tabular form";
    console.log("Calling API for question:", question);
    try {
      let params = { prompt: question };
      let response = await SmartSearchService.getSmartSearchData(params);
      if (response.success) {
        setApiResponse(response.data);
      }
    } catch (error) {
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

  return (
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

        {/* Subcategory Dropdown (Only shows when a main category is selected) */}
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

        <input
          type="text"
          value={inputValue}
          onChange={handleInputChange}
          placeholder="Enter a search term"
        />
        <button className="btn-custom" onClick={searchQuery} disabled={inputValue.trim().split(/\s+/).length <= 3}>
          Search
        </button>
      </div>

      <div className="internet-block">
        {suggestedQuestions.length > 0 && (
          <ol>
            {suggestedQuestions.map((question, index) => (
              <li key={index} onClick={() => handleQuestionClick(question)} className="question-item">
                {question}
              </li>
            ))}
          </ol>
        )}
      </div>

      {apiResponse && (
        <div className="api-response">
          <h6>API Response:</h6>
          <textarea className="response-textarea" value={apiResponse} readOnly></textarea>
          <pre>{apiResponse}</pre>
        </div>
      )}
    </div>
  );
};

export default SmartSearch;
