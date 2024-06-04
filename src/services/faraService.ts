//const FARA_ENDPOINT = "https://aiqonline-hubupload.onrender.com";
const FARA_ENDPOINT = "http://localhost:8000";

const SUMMARISE_PROMPT_TEXT = `You are a food scientist trying to extract information based on a query from SEARCH ENGINE RESULTS.
The SEARCH ENGINE RESULTS for a query are provided in a JSON array of objects with keys 'snippet', 'title' and 'link'.

Follow the steps given below :

Step 1 : For each result in the search engine results array identify if the snippet consist of the answer for the given QUERY. The answer will mostly include numeric values.

Step 2 : From all the snippets that consists of the answer for the query, provide a concise answer to the query.

Step 3 : Output the results in json format described below.

(json object curly brace opening)
  "overall_summary" : (The consise answer from step 2),
  "result_array" :
    [
        (json object curly brace opening)
        "link": (the corresponding link),
        "title": (the corresponding title),
        "snippet": (the corresponding snippet),
        "contains_info": (a boolean that is True if the snippet contains any info about the query and False otherwise),
        "summary": (answer to the QUERY based on the snippet if contains_info is True, else response that the exact result is most likely not present in this result.)
        (json object curly brace closing) ,
    ]
(json object curly brace closing)

If the number of results that consists of the info about the QUERY in "result_array" is less than {n_results}, output maximum of {n_results} results.

QUERY and SEARCH ENGINE RESULTS are given below.

# QUERY : {query}

# SEARCH ENGINE RESULTS : {results}
`;

const faraFetcher = async (endpoint: string, params: RequestInit) => {
  const response = await fetch(`${FARA_ENDPOINT}/${endpoint}`, {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'session-id': 'fara20240511'
    },
    mode: 'cors',
    ...params,
  });

  if (!response.ok) {
    throw new Error(`HTTP error! Status: ${response.status}`);
  }

  return response.json();
};

export const queryWeb = async (query: string, query_prefix: string, query_suffix: string, n_results: number, summarise_results: string) => {
  try {
    const data = await faraFetcher('query/web', {
      method: 'POST',
      body: JSON.stringify({ query, query_prefix, query_suffix, n_results, summarise_results,summarise_prompt_text: SUMMARISE_PROMPT_TEXT }),
    });
    return data;
  } catch (error) {
    console.error('Error:', error);
    return {
      status: false,
      data: [],
      message: error,
    };
  }
};
