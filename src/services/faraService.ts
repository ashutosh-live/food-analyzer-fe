const FARA_ENDPOINT = "http://localhost:8000";

const faraFetcher = async (endpoint: string, params: RequestInit) => {
  const response = await fetch(`${FARA_ENDPOINT}/${endpoint}`, {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'session-id': 'fara20240511'
    },
    mode: 'cors',
    credentials: 'include',
    ...params,
  });

  if (!response.ok) {
    throw new Error(`HTTP error! Status: ${response.status}`);
  }

  return response.json();
};

export const queryWeb = async (query: string, query_prefix: string, query_suffix: string, n_results: number, summarise_results: string, summarise_prompt_text: string|undefined) => {
  try {
    const data = await faraFetcher('query/web', {
      method: 'POST',
      body: JSON.stringify({ query, query_prefix, query_suffix, n_results, summarise_results, summarise_prompt_text }),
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
