import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [memes, setMemes] = useState([]);
  const [topText, setTopText] = useState('');
  const [bottomText, setBottomText] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState('');

  const memeTemplates = [
    'https://i.imgflip.com/1bij.jpg',
    'https://i.imgflip.com/5c7lwq.jpg',
    'https://i.imgflip.com/1ur9b0.jpg'
  ];

  useEffect(() => {
    fetchMemes();
  }, []);

  const fetchMemes = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/memes');
      setMemes(response.data);
    } catch (error) {
      console.error('Error fetching memes:', error);
    }
  };

  const createMeme = async () => {
    if (!selectedTemplate) return;
    
    try {
      const memeData = {
        title: 'Custom Meme',
        imageUrl: selectedTemplate,
        topText,
        bottomText
      };
      
      await axios.post('http://localhost:5000/api/memes', memeData);
      fetchMemes();
      setTopText('');
      setBottomText('');
    } catch (error) {
      console.error('Error creating meme:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">
          Meme Generator
        </h1>
        
        <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-2xl font-semibold mb-4">Create Your Meme</h2>
          
          <div className="grid grid-cols-3 gap-4 mb-4">
            {memeTemplates.map((template, index) => (
              <img
                key={index}
                src={template}
                alt={`Template ${index + 1}`}
                className={`w-full h-32 object-cover cursor-pointer rounded border-2 ${
                  selectedTemplate === template ? 'border-blue-500' : 'border-gray-300'
                }`}
                onClick={() => setSelectedTemplate(template)}
              />
            ))}
          </div>
          
          <div className="space-y-4">
            <input
              type="text"
              placeholder="Top text"
              value={topText}
              onChange={(e) => setTopText(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            
            <input
              type="text"
              placeholder="Bottom text"
              value={bottomText}
              onChange={(e) => setBottomText(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            
            <button
              onClick={createMeme}
              className="w-full bg-blue-500 text-white py-3 px-6 rounded-lg hover:bg-blue-600 transition duration-200"
            >
              Generate Meme
            </button>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {memes.map((meme) => (
            <div key={meme._id} className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="relative">
                <img
                  src={meme.imageUrl}
                  alt={meme.title}
                  className="w-full h-64 object-cover"
                />
                {meme.topText && (
                  <div className="absolute top-2 left-0 right-0 text-center">
                    <span className="bg-black bg-opacity-50 text-white px-2 py-1 text-lg font-bold">
                      {meme.topText}
                    </span>
                  </div>
                )}
                {meme.bottomText && (
                  <div className="absolute bottom-2 left-0 right-0 text-center">
                    <span className="bg-black bg-opacity-50 text-white px-2 py-1 text-lg font-bold">
                      {meme.bottomText}
                    </span>
                  </div>
                )}
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-gray-800">{meme.title}</h3>
                <p className="text-sm text-gray-600">
                  {new Date(meme.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;