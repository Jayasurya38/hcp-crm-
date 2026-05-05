import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { updateFormField } from '../redux/interactionSlice';
import axios from 'axios';
import { Mic, Search, Plus, Smile, Meh, Frown, X } from 'lucide-react';

const LogInteractionForm = () => {
  const dispatch = useDispatch();
  const formData = useSelector((state) => state.interaction.formData);

  const handleChange = (e) => {
    const { name, value } = e.target;
    dispatch(updateFormField({ field: name, value }));
  };

  const handleSentimentChange = (value) => {
    dispatch(updateFormField({ field: 'sentiment', value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:8000/api/interactions', formData);
      alert('Interaction logged successfully!');
    } catch (error) {
      console.error("Error logging interaction:", error);
      alert("Failed to log interaction.");
    }
  };

  return (
    <div className="bg-white rounded-lg shadow p-6 max-h-screen overflow-y-auto w-full max-w-3xl border border-gray-200">
      <h2 className="text-xl font-semibold mb-6 text-gray-800 border-b pb-2">Interaction Details</h2>
      <form onSubmit={handleSubmit} className="space-y-6 text-sm">
        
        {/* HCP Name and Interaction Type */}
        <div className="flex gap-4">
          <div className="flex-1">
            <label className="block text-gray-700 mb-1 font-medium">HCP Name</label>
            <input 
              type="text" 
              name="hcp_name" 
              value={formData.hcp_name} 
              onChange={handleChange}
              placeholder="Search or select HCP..."
              className="w-full border border-gray-300 rounded p-2 focus:outline-none focus:border-blue-500"
            />
          </div>
          <div className="flex-1">
            <label className="block text-gray-700 mb-1 font-medium">Interaction Type</label>
            <select 
              name="interaction_type" 
              value={formData.interaction_type} 
              onChange={handleChange}
              className="w-full border border-gray-300 rounded p-2 focus:outline-none focus:border-blue-500 bg-white"
            >
              <option>Meeting</option>
              <option>Call</option>
              <option>Email</option>
              <option>Event</option>
            </select>
          </div>
        </div>

        {/* Date and Time */}
        <div className="flex gap-4">
          <div className="flex-1">
            <label className="block text-gray-700 mb-1 font-medium">Date</label>
            <input 
              type="date" 
              name="date" 
              value={formData.date} 
              onChange={handleChange}
              className="w-full border border-gray-300 rounded p-2 focus:outline-none focus:border-blue-500"
            />
          </div>
          <div className="flex-1">
            <label className="block text-gray-700 mb-1 font-medium">Time</label>
            <input 
              type="time" 
              name="time" 
              value={formData.time} 
              onChange={handleChange}
              className="w-full border border-gray-300 rounded p-2 focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>

        {/* Attendees */}
        <div>
          <label className="block text-gray-700 mb-1 font-medium">Attendees</label>
          <input 
            type="text" 
            name="attendees" 
            value={formData.attendees} 
            onChange={handleChange}
            placeholder="Enter names or search..."
            className="w-full border border-gray-300 rounded p-2 focus:outline-none focus:border-blue-500"
          />
        </div>

        {/* Topics Discussed */}
        <div>
          <label className="block text-gray-700 mb-1 font-medium">Topics Discussed</label>
          <div className="relative">
            <textarea 
              name="topics_discussed" 
              value={formData.topics_discussed} 
              onChange={handleChange}
              placeholder="Enter key discussion points..."
              className="w-full border border-gray-300 rounded p-2 h-24 resize-none focus:outline-none focus:border-blue-500"
            />
            <button type="button" className="absolute bottom-3 right-3 text-gray-400 hover:text-gray-600">
              <Mic size={16} />
            </button>
          </div>
          <button 
            type="button" 
            onClick={() => alert("Voice Note Transcription Prototype: This feature would use browser Speech Recognition API to record, transcribe, and automatically populate the 'Topics Discussed' field.")}
            className="mt-3 flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm py-1.5 px-3 rounded-md font-medium border border-gray-300 transition-colors"
          >
            <Mic size={14} className="text-gray-600" /> Summarize from Voice Note (Requires Consent)
          </button>
        </div>

        {/* Materials Shared / Samples Distributed */}
        <div>
          <h3 className="text-gray-700 mb-2 font-medium">Materials Shared / Samples Distributed</h3>
          
          <div className="space-y-3">
            <div className="border border-gray-200 rounded p-3 bg-white">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-700">Materials Shared</span>
                <button 
                  type="button" 
                  onClick={() => dispatch(updateFormField({ field: 'materials_shared', value: 'OncoBoost Phase III Clinical Trial Data PDF' }))}
                  className="flex items-center gap-1 text-xs border border-gray-300 rounded px-3 py-1.5 hover:bg-gray-50 text-gray-700 font-medium transition-colors"
                >
                  <Search size={12} /> Search/Add
                </button>
              </div>
              {formData.materials_shared ? (
                <div className="flex items-center justify-between bg-blue-50 p-2 rounded border border-blue-100 mt-2">
                  <span className="text-sm text-blue-700 font-medium">{formData.materials_shared}</span>
                  <button 
                    type="button" 
                    onClick={() => dispatch(updateFormField({ field: 'materials_shared', value: '' }))} 
                    className="text-blue-400 hover:text-blue-600 focus:outline-none"
                    title="Remove material"
                  >
                    <X size={14} />
                  </button>
                </div>
              ) : (
                <p className="text-sm text-gray-400 italic mt-2">No materials added.</p>
              )}
            </div>

            <div className="border border-gray-200 rounded p-3 bg-white">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-700">Samples Distributed</span>
                <button 
                  type="button" 
                  onClick={() => dispatch(updateFormField({ field: 'samples_distributed', value: 'CardioZyme 10mg Starter Pack (Qty: 2)' }))}
                  className="flex items-center gap-1 text-xs border border-gray-300 rounded px-3 py-1.5 hover:bg-gray-50 text-gray-700 font-medium transition-colors"
                >
                  <Plus size={14} /> Add Sample
                </button>
              </div>
              {formData.samples_distributed ? (
                <div className="flex items-center justify-between bg-blue-50 p-2 rounded border border-blue-100 mt-2">
                  <span className="text-sm text-blue-700 font-medium">{formData.samples_distributed}</span>
                  <button 
                    type="button" 
                    onClick={() => dispatch(updateFormField({ field: 'samples_distributed', value: '' }))} 
                    className="text-blue-400 hover:text-blue-600 focus:outline-none"
                    title="Remove sample"
                  >
                    <X size={14} />
                  </button>
                </div>
              ) : (
                <p className="text-sm text-gray-400 italic mt-2">No samples added.</p>
              )}
            </div>
          </div>
        </div>

        {/* Sentiment */}
        <div>
          <label className="block text-gray-700 mb-2 font-medium">Observed/Inferred HCP Sentiment</label>
          <div className="flex gap-6 items-center">
            {['Positive', 'Neutral', 'Negative'].map(s => {
              const Icon = s === 'Positive' ? Smile : s === 'Neutral' ? Meh : Frown;
              const iconColor = s === 'Positive' ? 'text-green-500' : s === 'Neutral' ? 'text-yellow-500' : 'text-red-500';
              return (
                <label key={s} className="flex items-center gap-2 cursor-pointer">
                  <input 
                    type="radio" 
                    name="sentiment" 
                    value={s} 
                    checked={formData.sentiment === s}
                    onChange={() => handleSentimentChange(s)}
                    className="w-4 h-4 text-blue-600 focus:ring-blue-500 border-gray-300 mt-1"
                  />
                  <div className={`flex flex-col items-center`}>
                    <Icon size={20} className={iconColor} />
                    <span className="text-gray-700 text-sm font-medium">{s}</span>
                  </div>
                </label>
              );
            })}
          </div>
        </div>

        {/* Outcomes */}
        <div>
          <label className="block text-gray-700 mb-1 font-medium">Outcomes</label>
          <textarea 
            name="outcomes" 
            value={formData.outcomes} 
            onChange={handleChange}
            placeholder="Key outcomes or agreements..."
            className="w-full border border-gray-300 rounded p-2 h-20 resize-none focus:outline-none focus:border-blue-500"
          />
        </div>

        {/* Follow-up Actions */}
        <div>
          <label className="block text-gray-700 mb-1 font-medium">Follow-up Actions</label>
          <div className="relative">
            <textarea 
              name="follow_up_actions" 
              value={formData.follow_up_actions} 
              onChange={handleChange}
              placeholder="Enter next steps or tasks..."
              className="w-full border border-gray-300 rounded p-2 h-20 resize-none focus:outline-none focus:border-blue-500"
            />
            <button type="button" className="absolute bottom-3 right-3 text-gray-400 hover:text-gray-600">
              <Mic size={16} />
            </button>
          </div>
        </div>

        {/* AI Suggested Follow-ups */}
        <div>
          <h4 className="text-sm font-semibold text-gray-700 mb-2">AI Suggested Follow-ups:</h4>
          <ul className="space-y-1.5">
            <li>
              <button 
                type="button" 
                onClick={() => dispatch(updateFormField({ 
                  field: 'follow_up_actions', 
                  value: formData.follow_up_actions ? formData.follow_up_actions + '\n- Schedule follow-up meeting in 2 weeks' : '- Schedule follow-up meeting in 2 weeks' 
                }))}
                className="text-blue-600 hover:underline text-sm text-left"
              >
                + Schedule follow-up meeting in 2 weeks
              </button>
            </li>
            <li>
              <button 
                type="button" 
                onClick={() => dispatch(updateFormField({ 
                  field: 'materials_shared', 
                  value: formData.materials_shared ? formData.materials_shared + ', OncoBoost Phase III PDF' : 'OncoBoost Phase III PDF' 
                }))}
                className="text-blue-600 hover:underline text-sm text-left"
              >
                + Send OncoBoost Phase III PDF
              </button>
            </li>
          </ul>
        </div>

        <div className="pt-4 flex justify-end">
          <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded shadow hover:bg-blue-700 transition">
            Save Interaction
          </button>
        </div>
      </form>
    </div>
  );
};

export default LogInteractionForm;
