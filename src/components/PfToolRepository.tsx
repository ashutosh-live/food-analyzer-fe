import React from 'react';
import { useEffect, useState } from 'react';
import * as gnps from "../services/gnps";
import { useAppDispatch } from '../hooks';
import { Link } from 'react-router-dom';
import ImageLoader from './ImageLoader';
import { hideOverlay, showOverlay } from '../slices/Overlay';


const PfToolRepository = () => {
  // State for metabolite form


  const [filterText, setFilterText] = useState('');

  const tableRows = [
    {
      Tool: 'BioProcess ML',
      Target: 'Proteins, peptides, enzymes, flavors',
      Function: 'AI-based fermentation optimization',
      KeyFeatures: '- Predicts optimal pH, temperature, and oxygen levels<br/>- Models real-time fermentation kinetics<br/>- Suggests process adjustments',
      UseCase: 'Improving enzyme yield and fermentation efficiency',
    },
    {
      Tool: 'Optimix',
      Target: 'Proteins, peptides, flavors, fragrances',
      Function: 'AI for real-time fermentation optimization',
      KeyFeatures: '- Simulates fermentation kinetics<br/>- Recommends nutrient and oxygen adjustments<br/>- Adapts to real-time process changes',
      UseCase: 'Increasing protein and peptide yield',
    },
    {
      Tool: 'LabTwin',
      Target: 'Proteins, peptides, enzymes, pigments',
      Function: 'AI-based lab automation and process monitoring',
      KeyFeatures: '- Provides real-time fermentation feedback<br/>- Suggests adjustments based on predictive models<br/>- Automates data collection and processing',
      UseCase: 'Automating protein and enzyme fermentation',
    },
    {
      Tool: 'RoboLiq',
      Target: 'Proteins, peptides, lipids',
      Function: 'AI for bioreactor automation and optimization',
      KeyFeatures: '- Adjusts pH, nutrient feed, and temperature<br/>- Predicts cell density and product yield<br/>- Optimizes fermentation time',
      UseCase: 'Increasing lipid and peptide production efficiency',
    },
    {
      Tool: 'DeepStrain',
      Target: 'Proteins, peptides, flavors, fragrances',
      Function: 'AI for strain and fermentation optimization',
      KeyFeatures: '- Predicts strain performance<br/>- Suggests fermentation adjustments<br/>- Models genetic and metabolic response',
      UseCase: 'Designing high-yield strains for peptide and fragrance production',
    },
    {
      Tool: 'SynbioAI',
      Target: 'Proteins, peptides, lipids, flavors',
      Function: 'AI for synthetic biology and fermentation coupling',
      KeyFeatures: '- Suggests synthetic pathway integration<br/>- Predicts fermentation bottlenecks<br/>- Optimizes bioprocess yield',
      UseCase: 'Developing synthetic pathways for precision fermentation',
    },
    {
      Tool: 'BioXcel',
      Target: 'Proteins, peptides, enzymes',
      Function: 'AI for biopharmaceutical fermentation',
      KeyFeatures: '- Predicts cell growth rate<br/>- Adjusts feed strategy<br/>- Models metabolic response',
      UseCase: 'Increasing biopharmaceutical yield',
    },
    {
      Tool: 'SuperPro Designer',
      Target: 'Proteins, enzymes, flavors, pigments',
      Function: 'Process simulation and optimization tool',
      KeyFeatures: '- Models upstream and downstream processing<br/>- Predicts process bottlenecks<br/>- Suggests cost-saving strategies',
      UseCase: 'Improving fermentation efficiency and scalability',
    },
    {
      Tool: 'OptKnock (part of COBRApy)',
      Target: 'Proteins, peptides, enzymes',
      Function: 'Predicts gene knockouts for pathway optimization',
      KeyFeatures: '- Identifies key metabolic bottlenecks<br/>- Suggests genetic modifications<br/>- Models fermentation response',
      UseCase: 'Improving strain performance in fermentation',
    },
    {
      Tool: 'BioMet',
      Target: 'Proteins, peptides, enzymes',
      Function: 'AI for metabolic network optimization',
      KeyFeatures: '- Predicts metabolic flux<br/>- Recommends pathway tuning<br/>- Simulates strain response to changes',
      UseCase: 'Enhancing metabolic efficiency in fermentation',
    },
    {
      Tool: 'DeepMetabolomics',
      Target: 'Lipids, enzymes, flavors, fragrances',
      Function: 'AI for metabolomic data interpretation',
      KeyFeatures: '- Analyzes metabolic flux<br/>- Suggests fermentation tuning<br/>- Predicts product yield',
      UseCase: 'Improving fermentation yield through metabolomic analysis',
    },
    {
      Tool: 'CellNetAnalyzer',
      Target: 'Proteins, enzymes, pigments, flavors',
      Function: 'AI for cell network modeling',
      KeyFeatures: '- Models cell growth and product formation<br/>- Suggests genetic and metabolic modifications<br/>- Optimizes bioreactor settings',
      UseCase: 'Increasing cell density and product formation rate',
    },
    {
      Tool: 'Biovista',
      Target: 'Proteins, enzymes, peptides',
      Function: 'AI for bioprocess troubleshooting and optimization',
      KeyFeatures: '- Predicts process deviations<br/>- Recommends corrective actions<br/>- Models fermentation failure points',
      UseCase: 'Troubleshooting enzyme and peptide fermentation',
    },
    {
      Tool: 'SEE (Systems Engineering Environment)',
      Target: 'Proteins, enzymes, lipids',
      Function: 'AI for bioreactor and fermentation optimization',
      KeyFeatures: '- Models bioreactor performance<br/>- Adjusts pH, temperature, and agitation<br/>- Predicts cell productivity',
      UseCase: 'Scaling up fermentation efficiency',
    },
  ];

  const filteredRows = tableRows.filter(row =>
    Object.values(row).some(val =>
      val.toLowerCase().includes(filterText.toLowerCase())
    )
  );

  function highlightText(text: string, search: string): (string | JSX.Element)[] {
    if (!search) return [text];
    const regex = new RegExp(`(${search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
    return text.split(regex).map((part: string, i: number) =>
      regex.test(part)
        ? <span key={i} style={{ background: '#ffe066', fontWeight: 'bold' }}>{part}</span>
        : part
    );
  }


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
              <li>PF Tools</li>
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
                    <div className="Main table">
                            <div style={{marginTop: '2rem', marginBottom: '1rem'}}>
  <input
    type="text"
    placeholder="Filter tools..."
    value={filterText}
    onChange={e => setFilterText(e.target.value)}
    style={{width: '100%', padding: '8px', fontSize: '1rem', borderRadius: '4px', border: '1px solid #ccc'}}
  />
</div>
<table className="table table-bordered">
  <thead>
    <tr>
      <th>Tool</th>
      <th>Target</th>
      <th>Function</th>
      <th>Key Features</th>
      <th>Use Case</th>
    </tr>
  </thead>
  <tbody>
    {filteredRows.map((row, idx) => (
      <tr key={idx}>
        <td>{highlightText(row.Tool, filterText)}</td>
        <td>{highlightText(row.Target, filterText)}</td>
        <td>{highlightText(row.Function, filterText)}</td>
        <td>{highlightText(row.KeyFeatures.replace(/<br\/>/g, '\n'), filterText)}</td>
        <td>{highlightText(row.UseCase, filterText)}</td>
      </tr>
    ))}
  </tbody>
</table>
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

export default PfToolRepository;
