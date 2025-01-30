import { useEffect, useState } from 'react';
import * as SmartSearchService from '../services/smartSearch';
import { useAppSelector } from '../hooks';
const categoriesData = {
  "bioactive compounds, metabolites, oils/fats, solvents, organic acid, prebiotics, postbiotics, gas": [
    "What are the best microbial hosts (e.g., yeast, bacteria, fungi) for producing [specific compound]?",
    "Which is the better host between native producers and engineered hosts for the [specific compound]?",
    "What genetic engineering strategies are effective for optimizing yield of [specific compound]?",
    // Add the rest of the questions here
  ],
  "Competitors": [
    "Who are the main competitors in the [specific biotechnology field or product]?",
    "What are the strengths and weaknesses of competitors in this market?",
    "How does [Competitor A] differentiate its biotechnology product from others in the industry?",
    "What is the market share of [Competitor A] in the [specific product or service] category?",
    "What are recent innovations or launches by [Competitor A]?",
    "What strategic partnerships or collaborations has [Competitor A] entered into?",
    "How does [Competitor A] price its products compared to its competitors?",
  ],
  "Field of applications": [
    "What are the primary applications of [specific biotechnology product] across industries?",
    "Which emerging industries are adopting [specific biotechnology product]?",
    "How is [specific product/technology] used in healthcare, agriculture, or industrial processes?",
    "What are the primary applications of [specific biotechnology product] across industries?",
    "Are there niche applications for [specific biotechnology product] that competitors are not addressing?"  
  ],
  "revenue": [
    "What is the estimated annual revenue of [Competitor A] or the [specific biotechnology market]?",
    "How does revenue growth in the [specific biotechnology field] compare to the broader biotech sector?",
    "What factors are contributing most to revenue growth in the [specific product/market] segment?",
    "What pricing strategies are common in this biotechnology market?"    
  ],
  "risk and challenges": [ 
    "What are the key risks associated with the [specific biotechnology product] market?",
    "How do economic trends impact the adoption of [specific biotechnology product]?",
    "What technical challenges are faced in producing [specific biotechnology product] at scale?",
    "Are there supply chain risks for materials used in [specific biotechnology product]?",
    "How does new competition impact the market dynamics for [specific biotechnology product]?",
    "What factors might limit the adoption of bioactive compounds produced via precision fermentation in [specific industry]?"    
  ],
  "regulatory and compliance": [
    "What are the primary regulatory requirements for [specific biotechnology product] in [region/country]?",
    "How do FDA, EMA, or other regulatory bodies oversee [specific product/technology]?",
    "What are the common regulatory challenges in bringing [specific biotechnology product] to market?",
    "How do evolving regulations impact the commercialization of [specific biotechnology product]?",
    "What is the typical timeline for regulatory approval of [specific biotechnology product] in [specific region]?",
    "Are there any fast-track approval pathways for [specific biotechnology product]?",
    "What are the regulatory requirements for producing and selling [specific bioactive compound] in [specific market/region]?",
    "How can I ensure compliance with food safety, pharmaceutical, or industrial standards?",
    "What certifications (e.g., organic, non-GMO) are critical for marketing [specific bioactive compound]?"    
  ],
  "Market Demand": [ 
    "What bioactive compounds have high demand in the [specific industry, e.g., pharmaceuticals or food]?",
    "Which bioactive compounds are difficult or expensive to extract conventionally but feasible through precision fermentation?",
    "How can I identify the most viable bioactive compounds for precision fermentation based on market trends and technical feasibility?",
    "What strategies ensure long-term competitiveness in the evolving biotechnology market?"    
  ],
  "Collaboraions": [  
    "Who are the leading academic or industry partners in precision fermentation R&D?",
    "What grants or funding opportunities are available for precision fermentation projects?",
    "What partnerships are needed for reliable sourcing of feedstocks and distribution of bioactive compounds?"    
  ],
  
};

const SmartSearch = () => {
  const [inputValue, setInputValue] = useState("");
  const [suggestedQuestions, setSuggestedQuestions] = useState([]);
  const [apiResponse, setApiResponse] = useState(null);

  const handleInputChange = (e) => {
    const value = e.target.value;
    setInputValue(value);

    // Check if the input matches any category
    const matchedCategory = Object.keys(categoriesData).find((category) =>
      category.toLowerCase().includes(value.toLowerCase())
    );

    if (matchedCategory) {
      const replacedQuestions = categoriesData[matchedCategory].map((question) =>
        question.replace(/\[.*?\]/g, value) // Replace placeholder with search term
      );
      setSuggestedQuestions(replacedQuestions);
    } else {
      setSuggestedQuestions([]); // No matching category
    }
  };

  const handleQuestionClick = async (question)  => {
    question = question+"provide result in tabular form";
    console.log("Calling API for question:", question);
    // Add your API call logic here
    try {
      let params = { "prompt": question}
      console.log(params)
      let response = await SmartSearchService.getSmartSearchData(params);
     // const data = await response.json();
     console.log(" response:", response.success)
     if(response.success){
      setApiResponse(response.data);
     }
     
      //console.log("API Response:", data);
    } catch (error) {
      console.error("Error calling API:", error);
    }
  };

  const searchQuery = async (inputValue) => {
    console.log("Calling API for searchQuery:", inputValue);
    try {
      let params = { "prompt": inputValue}
      console.log(params)
      let response = await SmartSearchService.getSmartSearchData(params);
     // const data = await response.json();
     console.log(" response:", response.success)
     if(response.success){
      setApiResponse(response.data);
     }
     
      //console.log("API Response:", data);
    } catch (error) {
      console.error("Error calling API:", error);
      //setApiResponse({error, "Failed to fetch response" });
    }
  };
  return (
    <div className="internet-container">
      <div className="internet-block">
        {suggestedQuestions.length > 0 && (
          <ol className="">
            {suggestedQuestions.map((question, index) => (
              <li key={index} onClick={() => handleQuestionClick(question)} className="question-item">
                {question}
              </li>
            ))}
          </ol>
        )}
      </div>
      <div className="internet-input">
        <input
          type="text"
          name="userURL"

          value={inputValue}
          onChange={handleInputChange}
          placeholder="Enter a category or query"
        />
        <button className="btn-custom" onClick={() => searchQuery(inputValue)}>
          Search
        </button>
      </div>
      {apiResponse && (
        <div className="api-response">
          <h6>API Response:</h6>
          <textarea  value={apiResponse}></textarea>
          <pre>{apiResponse}</pre>
        </div>
      )}
    </div>
  );
};

export default SmartSearch;
