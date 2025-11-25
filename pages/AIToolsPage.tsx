
import React, { useState, useRef, useEffect, useCallback } from 'react';
// FIX: Corrected import from utils/helpers.ts. GoogleGenAI is not exported from helpers and is not used in this file.
import { ai, fileToBase64, encode, decode, decodeAudioData, createBlob } from '../utils/helpers';
import { Modality, LiveServerMessage } from '@google/genai';
import Tooltip from '../components/Tooltip';
import { useData } from '../contexts/DataContext';

// --- Reusable UI Components ---
const ToolContainer: React.FC<{ title: string; description: string; children: React.ReactNode }> = ({ title, description, children }) => (
    <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700">
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{title}</h3>
        <p className="mt-2 text-gray-600 dark:text-gray-400">{description}</p>
        <div className="mt-6 border-t border-gray-200 dark:border-gray-700 pt-6">{children}</div>
    </div>
);

const FileInput: React.FC<{ onFileSelect: (file: File) => void; accept: string; id: string }> = ({ onFileSelect, accept, id }) => (
    <div>
        <label htmlFor={id} className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Upload Image</label>
        <input
            id={id}
            type="file"
            accept={accept}
            onChange={(e) => e.target.files && onFileSelect(e.target.files[0])}
            className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-smart-blue hover:file:bg-blue-100 dark:text-gray-400 file:dark:bg-blue-900 file:dark:text-blue-200 hover:file:dark:bg-blue-800"
        />
    </div>
);

const TextInput: React.FC<{ value: string; onChange: (value: string) => void; placeholder: string; label: string; id: string }> = ({ value, onChange, placeholder, label, id }) => (
    <div>
        <label htmlFor={id} className="block text-sm font-medium text-gray-700 dark:text-gray-300">{label}</label>
        <input
            id={id}
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            className="mt-1 block w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-smart-blue focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:placeholder-gray-400"
        />
    </div>
);

const SubmitButton: React.FC<{ onClick: () => void; text: string; isLoading: boolean, tooltipText: string }> = ({ onClick, text, isLoading, tooltipText }) => (
    <Tooltip text={tooltipText}>
        <button
            onClick={onClick}
            disabled={isLoading}
            className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-lg font-medium text-white bg-smart-blue hover:bg-smart-blue-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-smart-blue disabled:bg-gray-400 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105"
        >
            {isLoading ? (
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
            ) : text}
        </button>
    </Tooltip>
);


// --- AI Tool Components ---

const ImageEditor: React.FC = () => {
    const [prompt, setPrompt] = useState('');
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [imageBase64, setImageBase64] = useState('');
    const [resultImage, setResultImage] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    // New state for text overlay
    const [overlayText, setOverlayText] = useState('Hello World');
    const [fontFamily, setFontFamily] = useState('Poppins');
    const [fontSize, setFontSize] = useState(48);
    const [fontColor, setFontColor] = useState('#FFFFFF');
    const [finalImage, setFinalImage] = useState('');

    const handleGenerate = async () => {
        if (!prompt || !imageFile) {
            setError('Please provide both an image and a prompt.');
            return;
        }
        setError('');
        setIsLoading(true);
        setResultImage('');
        setFinalImage(''); // Reset final image on new generation
        try {
            const base64Data = await fileToBase64(imageFile);
            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash-image',
                contents: {
                    parts: [
                        { inlineData: { data: base64Data, mimeType: imageFile.type } },
                        { text: prompt },
                    ],
                },
                config: { responseModalities: [Modality.IMAGE] },
            });

            for (const part of response.candidates[0].content.parts) {
                if (part.inlineData) {
                    const generatedImage = `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
                    setResultImage(generatedImage);
                }
            }
        } catch (e: any) {
            setError(`An error occurred: ${e.message}`);
        } finally {
            setIsLoading(false);
        }
    };

    const handleFileSelect = (file: File) => {
        setImageFile(file);
        setResultImage('');
        setFinalImage('');
        const reader = new FileReader();
        reader.onloadend = () => {
            setImageBase64(reader.result as string);
        };
        reader.readAsDataURL(file);
    };

    const handleApplyTextOverlay = () => {
        if (!resultImage) {
            setError('Please generate an image first before applying text.');
            return;
        }
        if (!overlayText) {
            setError('Please provide text to apply as an overlay.');
            return;
        }
        setError('');

        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        if (!ctx) {
            setError('Could not get canvas context.');
            return;
        }

        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => {
            canvas.width = img.width;
            canvas.height = img.height;
            ctx.drawImage(img, 0, 0);

            // Style the text
            ctx.font = `${fontSize}px ${fontFamily}`;
            ctx.fillStyle = fontColor;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';

            // Add a simple shadow for better readability
            ctx.shadowColor = 'rgba(0, 0, 0, 0.5)';
            ctx.shadowBlur = 5;

            // Draw text in the center
            ctx.fillText(overlayText, canvas.width / 2, canvas.height / 2);

            // Get the new image URL
            const dataUrl = canvas.toDataURL('image/png');
            setFinalImage(dataUrl);
        };
        img.onerror = () => {
            setError('Failed to load the generated image for overlay.');
        };
        img.src = resultImage;
    };


    return (
        <ToolContainer title="AI Image Editor" description="Upload an image and use a prompt to modify it. Then, add text overlay.">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Input Column */}
                <div className="space-y-6">
                    <FileInput onFileSelect={handleFileSelect} accept="image/*" id="editor-file-input" />

                    {imageBase64 && (
                        <div>
                            <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Preview:</p>
                            <img src={imageBase64} alt="Input preview" className="rounded-lg shadow-md max-w-full" />
                        </div>
                    )}

                    <TextInput
                        id="editor-prompt"
                        label="Editing Prompt"
                        value={prompt}
                        onChange={setPrompt}
                        placeholder="e.g., 'make the sky a vibrant sunset'"
                    />
                    <SubmitButton onClick={handleGenerate} text="Generate Edit" isLoading={isLoading} tooltipText="Use AI to edit the image based on your prompt"/>
                    {error && <p className="text-red-500 text-sm">{error}</p>}
                </div>

                {/* Output Column */}
                <div>
                    {resultImage && (
                        <div className="p-6 bg-smart-secondary dark:bg-gray-800 rounded-lg">
                             <h4 className="text-lg font-semibold text-gray-800 dark:text-white">Generated Image:</h4>
                             <div className="mt-4 relative">
                                <img src={finalImage || resultImage} alt="Generated result" className="rounded-lg shadow-md max-w-full mx-auto" />
                                {finalImage && <p className="text-center text-sm text-green-600 mt-2">Text overlay applied!</p>}
                            </div>

                            {/* Text Overlay Controls */}
                            <div className="mt-6 border-t dark:border-gray-600 pt-6">
                                <h4 className="text-lg font-semibold text-gray-800 dark:text-white">Add Text Overlay</h4>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                                    <TextInput id="overlay-text" label="Text" value={overlayText} onChange={setOverlayText} placeholder="Your Text Here" />
                                    <TextInput id="overlay-font" label="Font Family" value={fontFamily} onChange={setFontFamily} placeholder="e.g., Arial" />
                                    <div>
                                        <label htmlFor="overlay-size" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Font Size</label>
                                        <input id="overlay-size" type="number" value={fontSize} onChange={(e) => setFontSize(parseInt(e.target.value, 10))} className="mt-1 block w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-smart-blue focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white"/>
                                    </div>
                                    <div>
                                        <label htmlFor="overlay-color" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Font Color</label>
                                        <input id="overlay-color" type="color" value={fontColor} onChange={(e) => setFontColor(e.target.value)} className="mt-1 block w-full h-[54px] border-none rounded-lg shadow-sm bg-gray-50 dark:bg-gray-700 "/>
                                    </div>
                                </div>
                                <div className="mt-4">
                                     <Tooltip text="Apply the configured text to the generated image">
                                        <button
                                            onClick={handleApplyTextOverlay}
                                            className="w-full bg-green-600 text-white font-bold py-2 px-4 rounded-full hover:bg-green-700 transition-all duration-300 transform hover:scale-105"
                                        >
                                            Apply Text
                                        </button>
                                     </Tooltip>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </ToolContainer>
    );
};


const ImageGenerator: React.FC = () => {
    const [prompt, setPrompt] = useState('A photorealistic image of a majestic lion in the savanna at sunset');
    const [generatedImage, setGeneratedImage] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const handleGenerate = async () => {
        if (!prompt) {
            setError('Please enter a prompt.');
            return;
        }
        setError('');
        setIsLoading(true);
        setGeneratedImage('');
        try {
            const response = await ai.models.generateImages({
                model: 'imagen-4.0-generate-001',
                prompt: prompt,
                config: { numberOfImages: 1 },
            });
            const base64ImageBytes = response.generatedImages[0].image.imageBytes;
            setGeneratedImage(`data:image/png;base64,${base64ImageBytes}`);
        } catch (e: any) {
            setError(`An error occurred: ${e.message}`);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <ToolContainer title="AI Image Generator" description="Describe an image you want to create, and our AI will bring it to life.">
            <div className="space-y-6">
                <TextInput
                    id="generator-prompt"
                    label="Image Description"
                    value={prompt}
                    onChange={setPrompt}
                    placeholder="e.g., 'A futuristic city on Mars'"
                />
                <SubmitButton onClick={handleGenerate} text="Generate Image" isLoading={isLoading} tooltipText="Generate an image from your text description"/>
                {error && <p className="text-red-500 text-sm">{error}</p>}
                {generatedImage && (
                    <div className="mt-6">
                        <h4 className="text-lg font-semibold text-gray-800 dark:text-white">Result:</h4>
                        <div className="mt-4">
                            <img src={generatedImage} alt="Generated result" className="rounded-lg shadow-md max-w-full mx-auto" />
                        </div>
                    </div>
                )}
            </div>
        </ToolContainer>
    );
};

const SpeechGenerator: React.FC = () => {
    const [text, setText] = useState('Hello! Welcome to Smartsoft Technologies. How can I help you today?');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const audioContextRef = useRef<AudioContext | null>(null);

    const handleGenerateSpeech = async () => {
        if (!text) {
            setError('Please enter some text to generate speech.');
            return;
        }
        setError('');
        setIsLoading(true);

        try {
            const response = await ai.models.generateContent({
                model: "gemini-2.5-flash-preview-tts",
                contents: [{ parts: [{ text: `Say cheerfully: ${text}` }] }],
                config: {
                    responseModalities: [Modality.AUDIO],
                    speechConfig: {
                        voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Kore' } },
                    },
                },
            });

            const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
            if (base64Audio) {
                if (!audioContextRef.current || audioContextRef.current.state === 'closed') {
                    audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
                }
                const ctx = audioContextRef.current;
                const audioBuffer = await decodeAudioData(decode(base64Audio), ctx, 24000, 1);
                const source = ctx.createBufferSource();
                source.buffer = audioBuffer;
                source.connect(ctx.destination);
                source.start();
            } else {
                setError('Failed to generate audio. The response was empty.');
            }
        } catch (e: any) {
            setError(`An error occurred: ${e.message}`);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <ToolContainer title="AI Text-to-Speech" description="Convert your text into natural-sounding speech with our AI voice generator.">
            <div className="space-y-6">
                <div>
                    <label htmlFor="tts-text" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Text to Convert</label>
                    <textarea
                        id="tts-text"
                        rows={5}
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        placeholder="Enter text here..."
                        className="mt-1 block w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-smart-blue focus:border-transparent dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:placeholder-gray-400"
                    />
                </div>
                <SubmitButton onClick={handleGenerateSpeech} text="Generate & Play Speech" isLoading={isLoading} tooltipText="Convert text to audio and play it"/>
                {error && <p className="text-red-500 text-sm">{error}</p>}
            </div>
        </ToolContainer>
    );
};


const LiveChat: React.FC = () => {
    const [isSessionActive, setIsSessionActive] = useState(false);
    const [transcription, setTranscription] = useState<string[]>([]);
    const [error, setError] = useState('');

    const sessionPromiseRef = useRef<Promise<any> | null>(null);
    const streamRef = useRef<MediaStream | null>(null);
    const inputAudioContextRef = useRef<AudioContext | null>(null);
    const outputAudioContextRef = useRef<AudioContext | null>(null);
    const scriptProcessorRef = useRef<ScriptProcessorNode | null>(null);
    const sourceRef = useRef<MediaStreamAudioSourceNode | null>(null);
    const nextStartTimeRef = useRef(0);

    const stopSession = useCallback(() => {
        if (sessionPromiseRef.current) {
            sessionPromiseRef.current.then(session => session.close());
            sessionPromiseRef.current = null;
        }

        if (streamRef.current) {
            streamRef.current.getTracks().forEach(track => track.stop());
            streamRef.current = null;
        }
        if (scriptProcessorRef.current) {
            scriptProcessorRef.current.disconnect();
            scriptProcessorRef.current = null;
        }
        if (sourceRef.current) {
            sourceRef.current.disconnect();
            sourceRef.current = null;
        }
        if (inputAudioContextRef.current && inputAudioContextRef.current.state !== 'closed') {
            inputAudioContextRef.current.close();
            inputAudioContextRef.current = null;
        }
        if (outputAudioContextRef.current && outputAudioContextRef.current.state !== 'closed') {
            outputAudioContextRef.current.close();
            outputAudioContextRef.current = null;
        }
        setIsSessionActive(false);
        nextStartTimeRef.current = 0;
    }, []);

    const startSession = async () => {
        setError('');
        setTranscription([]);
        setIsSessionActive(true);

        try {
            streamRef.current = await navigator.mediaDevices.getUserMedia({ audio: true });

            inputAudioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
            outputAudioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
            const outputNode = outputAudioContextRef.current.createGain();
            outputNode.connect(outputAudioContextRef.current.destination);
            
            let currentInputTranscription = '';
            let currentOutputTranscription = '';

            sessionPromiseRef.current = ai.live.connect({
                model: 'gemini-2.5-flash-native-audio-preview-09-2025',
                callbacks: {
                    onopen: () => {
                        if (!inputAudioContextRef.current || !streamRef.current) return;
                        sourceRef.current = inputAudioContextRef.current.createMediaStreamSource(streamRef.current);
                        scriptProcessorRef.current = inputAudioContextRef.current.createScriptProcessor(4096, 1, 1);
                        
                        scriptProcessorRef.current.onaudioprocess = (audioProcessingEvent) => {
                            const inputData = audioProcessingEvent.inputBuffer.getChannelData(0);
                            const pcmBlob = createBlob(inputData);
                            if (sessionPromiseRef.current) {
                                sessionPromiseRef.current.then((session) => {
                                    session.sendRealtimeInput({ media: pcmBlob });
                                });
                            }
                        };
                        sourceRef.current.connect(scriptProcessorRef.current);
                        scriptProcessorRef.current.connect(inputAudioContextRef.current.destination);
                    },
                    onmessage: async (message: LiveServerMessage) => {
                        const base64Audio = message.serverContent?.modelTurn?.parts[0]?.inlineData.data;
                        if (base64Audio && outputAudioContextRef.current) {
                            nextStartTimeRef.current = Math.max(nextStartTimeRef.current, outputAudioContextRef.current.currentTime);
                            const audioBuffer = await decodeAudioData(decode(base64Audio), outputAudioContextRef.current, 24000, 1);
                            const source = outputAudioContextRef.current.createBufferSource();
                            source.buffer = audioBuffer;
                            source.connect(outputNode);
                            source.start(nextStartTimeRef.current);
                            nextStartTimeRef.current += audioBuffer.duration;
                        }

                        if (message.serverContent?.inputTranscription) {
                            currentInputTranscription += message.serverContent.inputTranscription.text;
                        }
                         if (message.serverContent?.outputTranscription) {
                            currentOutputTranscription += message.serverContent.outputTranscription.text;
                        }
                        if (message.serverContent?.turnComplete) {
                            setTranscription(prev => [...prev, `You: ${currentInputTranscription}`, `AI: ${currentOutputTranscription}`]);
                            currentInputTranscription = '';
                            currentOutputTranscription = '';
                        }
                    },
                    onerror: (e: ErrorEvent) => {
                        setError(`Session error: ${e.message}`);
                        stopSession();
                    },
                    onclose: (e: CloseEvent) => {
                        stopSession();
                    },
                },
                config: {
                    responseModalities: [Modality.AUDIO],
                    inputAudioTranscription: {},
                    outputAudioTranscription: {},
                    speechConfig: {
                        voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Zephyr' } },
                    },
                },
            });

        } catch (e: any) {
            setError(`Failed to start session: ${e.message}`);
            setIsSessionActive(false);
        }
    };
    
    useEffect(() => {
        return () => {
            stopSession();
        };
    }, [stopSession]);

    return (
        <ToolContainer title="AI Live Conversation" description="Speak directly with our AI in a real-time voice chat. Ask questions, get information, and have a natural conversation.">
            <div className="space-y-6">
                {!isSessionActive ? (
                    <Tooltip text="Click to start a live voice conversation with the AI">
                        <button onClick={startSession} className="w-full bg-green-600 text-white font-bold py-3 px-6 rounded-full hover:bg-green-700 transition-all duration-300 transform hover:scale-105 text-lg flex items-center justify-center">
                            <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"></path></svg>
                            Start Voice Chat
                        </button>
                    </Tooltip>
                ) : (
                    <Tooltip text="Click to end the current voice session">
                        <button onClick={stopSession} className="w-full bg-red-600 text-white font-bold py-3 px-6 rounded-full hover:bg-red-700 transition-all duration-300 transform hover:scale-105 text-lg flex items-center justify-center">
                            <svg className="w-6 h-6 mr-2" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8 7a1 1 0 00-1 1v4a1 1 0 001 1h4a1 1 0 001-1V8a1 1 0 00-1-1H8z" clipRule="evenodd"></path></svg>
                            Stop Voice Chat
                        </button>
                    </Tooltip>
                )}
                 {error && <p className="text-red-500 text-sm text-center">{error}</p>}

                 <div className="mt-6 p-4 border-2 border-dashed dark:border-gray-600 rounded-lg min-h-[200px] bg-smart-secondary dark:bg-gray-800">
                    <h4 className="font-semibold text-gray-700 dark:text-gray-300">Live Transcription:</h4>
                    <div className="mt-2 space-y-2 text-gray-600 dark:text-gray-400">
                        {transcription.length > 0 ? (
                            transcription.map((line, index) => (
                                <p key={index} className={line.startsWith('AI:') ? 'font-semibold' : ''}>{line}</p>
                            ))
                        ) : (
                            <p className="italic text-center pt-8">{isSessionActive ? 'Listening...' : 'Start a session to see transcription.'}</p>
                        )}
                    </div>
                </div>
            </div>
        </ToolContainer>
    );
};


// --- AI Tools Page ---
const AIToolsPage: React.FC = () => {
    const { banners } = useData();
    const banner = banners.find(b => b.page === 'ai-tools') || {
        title: 'AI Creative Suite',
        subtitle: 'Harness the power of Gemini to fuel your creativity and productivity.',
        imageUrl: 'https://picsum.photos/seed/aitools/1920/1080'
    };

    return (
        <div className="bg-smart-secondary dark:bg-gray-900 overflow-hidden">
            {/* Header */}
            <div className="relative bg-cover bg-center py-24" style={{ backgroundImage: `url('${banner.imageUrl}')` }}>
                <div className="absolute inset-0 bg-smart-blue bg-opacity-70"></div>
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
                    <h1 className="text-4xl md:text-5xl font-extrabold animate-fade-in-up opacity-0">{banner.title}</h1>
                    <p className="mt-4 text-xl text-blue-100 animate-fade-in-up opacity-0" style={{ animationDelay: '0.2s' }}>{banner.subtitle}</p>
                </div>
            </div>

            {/* Tools Grid */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
                <div className="space-y-12">
                    <div className="animate-fade-in-up opacity-0">
                        <ImageGenerator />
                    </div>
                    <div className="animate-fade-in-up opacity-0" style={{ animationDelay: '0.2s' }}>
                        <ImageEditor />
                    </div>
                    <div className="animate-fade-in-up opacity-0" style={{ animationDelay: '0.4s' }}>
                        <SpeechGenerator />
                    </div>
                    <div className="animate-fade-in-up opacity-0" style={{ animationDelay: '0.6s' }}>
                        <LiveChat />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AIToolsPage;
