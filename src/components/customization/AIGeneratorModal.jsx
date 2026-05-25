import React, { useState, useEffect } from 'react';
import { X, Loader2, Download, CheckCircle, Sparkles } from 'lucide-react';
import { generateTableDescription } from '../../utils/gemini';
import './AIGeneratorModal.css';

const AIGeneratorModal = ({ onClose, layoutData }) => {
  const [status, setStatus] = useState('generating'); // generating, complete
  const [results, setResults] = useState({ topView: null, sideView: null, report: '' });
  const [imageLoading, setImageLoading] = useState(true);

  const runAI = async () => {
    try {
      setStatus('generating');
      setImageLoading(true);
      
      const aiResponse = await generateTableDescription(layoutData);
      
        // Generate image URLs using Pollinations.ai based on Gemini's prompt
        const basePrompt = aiResponse.imagePrompt || "elegant table setting";
        const negativePrompt = ", no food, empty plates, table setting only, high resolution, photorealistic";
        const topViewUrl = `https://pollinations.ai/p/${encodeURIComponent(basePrompt + ", top view" + negativePrompt)}?nologo=true`;
        const sideViewUrl = `https://pollinations.ai/p/${encodeURIComponent(basePrompt + ", perspective view" + negativePrompt)}?nologo=true`;

        setResults({
          topView: topViewUrl,
          sideView: sideViewUrl,
          report: aiResponse.report
        });
      } catch (err) {
        console.error("AI Generation Error:", err);
        setResults({
          topView: 'https://images.unsplash.com/photo-1549488344-c116c49c7161?w=800&q=80',
          sideView: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=80',
          report: "We're having trouble connecting to the AI styler right now, but here are some classic concepts for your inspiration."
        });
      } finally {
        setStatus('complete');
        // Safety: ensure loading state clears even if images fail silently
        setTimeout(() => setImageLoading(false), 15000);
      }
    };

  useEffect(() => {
    runAI();
  }, [layoutData]);

  return (
    <div className="modal-overlay">
      <div className="modal-content animate-fade-in glass-panel">
        <button className="close-btn" onClick={onClose}><X size={24} /></button>
        
        <h2>AI Layout Visualization</h2>
        
        {status === 'generating' ? (
          <div className="generating-state">
            <Loader2 className="spinner large-spinner" size={48} />
            <p>Our AI is analyzing your layout and requested ambience...</p>
            <p className="hint">This usually takes about 10-15 seconds.</p>
          </div>
        ) : (
          <div className="complete-state">
            <div className="success-header">
              <CheckCircle size={24} color="#10b981" />
              <h3>Generation Complete!</h3>
            </div>

            <div className="ai-report-section">
              <h4><Sparkles size={16} /> AI Styling Report</h4>
              <p>{results.report}</p>
            </div>
            
            <div className="image-results">
              <div className="image-card">
                <h4>Top Down View</h4>
                <div className={`img-wrapper ${imageLoading ? 'loading' : ''}`}>
                  {imageLoading && <div className="skeleton-loader"><Loader2 className="spinner" /></div>}
                  <img 
                    src={results.topView} 
                    alt="Top View" 
                    onLoad={() => {
                      console.log("Top view loaded");
                      setImageLoading(false);
                    }}
                    onError={(e) => {
                      console.error("Top view failed to load", e);
                      e.target.src = 'https://images.unsplash.com/photo-1549488344-c116c49c7161?w=800&q=80';
                      setImageLoading(false);
                    }}
                    style={{ opacity: imageLoading ? 0 : 1 }}
                  />
                </div>
              </div>
              <div className="image-card">
                <h4>Perspective View</h4>
                <div className={`img-wrapper ${imageLoading ? 'loading' : ''}`}>
                  {imageLoading && <div className="skeleton-loader"><Loader2 className="spinner" /></div>}
                  <img 
                    src={results.sideView} 
                    alt="Perspective View" 
                    onLoad={() => {
                      console.log("Side view loaded");
                      setImageLoading(false);
                    }}
                    onError={(e) => {
                      console.error("Side view failed to load", e);
                      e.target.src = 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=80';
                      setImageLoading(false);
                    }}
                    style={{ opacity: imageLoading ? 0 : 1 }}
                  />
                </div>
              </div>
            </div>

            <div className="modal-actions">
              <button className="primary-btn" onClick={runAI} disabled={status === 'generating'}><Sparkles size={18}/> Regenerate</button>
              <button className="secondary-btn" onClick={onClose}>Back to Editor</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AIGeneratorModal;
