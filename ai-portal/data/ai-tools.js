// AI Tools Database - Comprehensive collection of 150+ AI tools
// Data extracted from LIST AI markdown files

const aiToolsData = [
    // TEXT GENERATION TOOLS
    {
        name: 'ChatGPT',
        category: 'Text Generation',
        icon: '🤖',
        description: 'AI chatbot terpopuler untuk berbagai tugas writing, coding, dan conversation',
        pricing: 'Freemium',
        rating: 4.8,
        url: 'https://chat.openai.com',
        features: ['Conversational AI', 'Code generation', 'Creative writing', 'Image analysis'],
        model: 'GPT-4, GPT-4 Turbo, GPT-4o',
        tier: 'top'
    },
    {
        name: 'Claude',
        category: 'Text Generation',
        icon: '🧠',
        description: 'AI assistant dengan context window panjang dan kemampuan analisis dokumen',
        pricing: 'Freemium',
        rating: 4.7,
        url: 'https://claude.ai',
        features: ['Long context', 'Document analysis', 'Constitutional AI', 'Creative writing'],
        model: 'Claude 3 Opus, Sonnet, Haiku',
        tier: 'top'
    },
    {
        name: 'Google Gemini',
        category: 'Text Generation',
        icon: '🌟',
        description: 'AI multimodal dengan akses real-time web dan integrasi Google services',
        pricing: 'Freemium',
        rating: 4.6,
        url: 'https://gemini.google.com',
        features: ['Multimodal', 'Real-time web', 'Google integration', 'Voice assistant'],
        model: 'Gemini Pro, Gemini Ultra',
        tier: 'top'
    },
    {
        name: 'Microsoft Copilot',
        category: 'Text Generation',
        icon: '💼',
        description: 'AI assistant terintegrasi dengan Microsoft 365 dan web search',
        pricing: 'Freemium',
        rating: 4.5,
        url: 'https://copilot.microsoft.com',
        features: ['Microsoft 365 integration', 'Web search', 'Image generation', 'Office automation'],
        model: 'GPT-4 based',
        tier: 'top'
    },
    {
        name: 'Perplexity AI',
        category: 'Text Generation',
        icon: '🔍',
        description: 'AI search engine yang memberikan jawaban dengan sumber referensi',
        pricing: 'Freemium',
        rating: 4.4,
        url: 'https://perplexity.ai',
        features: ['AI search', 'Source citations', 'Real-time data', 'Research assistant'],
        model: 'Multiple models',
        tier: 'popular'
    },
    {
        name: 'Jasper AI',
        category: 'Text Generation',
        icon: '✍️',
        description: 'AI writing assistant untuk marketing dan business content',
        pricing: 'Paid',
        rating: 4.3,
        url: 'https://jasper.ai',
        features: ['Marketing copy', 'Brand voice', 'Templates', 'Team collaboration'],
        model: 'Multiple models',
        tier: 'business'
    },
    {
        name: 'Copy.ai',
        category: 'Text Generation',
        icon: '📝',
        description: 'AI copywriting tool untuk marketing dan sales content',
        pricing: 'Freemium',
        rating: 4.2,
        url: 'https://copy.ai',
        features: ['Marketing copy', 'Sales content', 'Templates', 'Workflow automation'],
        model: 'GPT-based',
        tier: 'business'
    },
    {
        name: 'Writesonic',
        category: 'Text Generation',
        icon: '🚀',
        description: 'AI writing platform dengan SEO optimization dan fact-checking',
        pricing: 'Freemium',
        rating: 4.1,
        url: 'https://writesonic.com',
        features: ['SEO optimization', 'Fact checking', 'Article writing', 'Chatbot creation'],
        model: 'GPT-4 based',
        tier: 'business'
    },
    {
        name: 'Grammarly',
        category: 'Text Generation',
        icon: '✅',
        description: 'AI writing assistant untuk grammar, style, dan tone improvement',
        pricing: 'Freemium',
        rating: 4.5,
        url: 'https://grammarly.com',
        features: ['Grammar check', 'Style improvement', 'Tone detection', 'Plagiarism check'],
        model: 'Grammarly AI',
        tier: 'popular'
    },
    {
        name: 'QuillBot',
        category: 'Text Generation',
        icon: '🪶',
        description: 'AI paraphrasing dan writing tool untuk content improvement',
        pricing: 'Freemium',
        rating: 4.3,
        url: 'https://quillbot.com',
        features: ['Paraphrasing', 'Grammar check', 'Summarizer', 'Citation generator'],
        model: 'QuillBot AI',
        tier: 'popular'
    },
    {
        name: 'Rytr',
        category: 'Text Generation',
        icon: '📄',
        description: 'AI writing assistant untuk berbagai jenis content creation',
        pricing: 'Freemium',
        rating: 4.0,
        url: 'https://rytr.me',
        features: ['Content creation', 'Multiple tones', 'Plagiarism check', 'SEO analyzer'],
        model: 'GPT-based',
        tier: 'emerging'
    },
    {
        name: 'Wordtune',
        category: 'Text Generation',
        icon: '🎵',
        description: 'AI writing companion untuk rewriting dan improving text',
        pricing: 'Freemium',
        rating: 4.2,
        url: 'https://wordtune.com',
        features: ['Text rewriting', 'Tone adjustment', 'Length control', 'Browser extension'],
        model: 'Wordtune AI',
        tier: 'popular'
    },

    // IMAGE GENERATION TOOLS
    {
        name: 'Midjourney',
        category: 'Image Generation',
        icon: '🎨',
        description: 'AI art generator terbaik untuk kreasi artistik dan visual profesional',
        pricing: 'Paid',
        rating: 4.9,
        url: 'https://midjourney.com',
        features: ['Photorealistic images', 'Artistic styles', 'Community gallery', '350-word prompts'],
        model: 'Midjourney v6',
        tier: 'top'
    },
    {
        name: 'DALL-E 3',
        category: 'Image Generation',
        icon: '🖼️',
        description: 'AI image generator dengan kemampuan text rendering terbaik',
        pricing: 'Paid',
        rating: 4.7,
        url: 'https://openai.com/dall-e-3',
        features: ['Text in images', 'ChatGPT integration', 'Safety filters', 'High quality'],
        model: 'DALL-E 3',
        tier: 'top'
    },
    {
        name: 'Stable Diffusion',
        category: 'Image Generation',
        icon: '🔧',
        description: 'Open-source AI image generator dengan customization penuh',
        pricing: 'Free',
        rating: 4.5,
        url: 'https://stability.ai',
        features: ['Open source', 'Local installation', 'Extensive customization', 'Community models'],
        model: 'SDXL, SD 3',
        tier: 'popular'
    },
    {
        name: 'Leonardo AI',
        category: 'Image Generation',
        icon: '🎭',
        description: 'AI image generator dengan focus pada game assets dan character design',
        pricing: 'Freemium',
        rating: 4.4,
        url: 'https://leonardo.ai',
        features: ['Game assets', 'Character design', 'Fine-tuned models', 'Canvas editor'],
        model: 'Leonardo Diffusion XL',
        tier: 'popular'
    },
    {
        name: 'Adobe Firefly',
        category: 'Image Generation',
        icon: '🔥',
        description: 'AI creative suite terintegrasi dengan Adobe Creative Cloud',
        pricing: 'Freemium',
        rating: 4.3,
        url: 'https://firefly.adobe.com',
        features: ['Adobe integration', 'Commercial safe', 'Text effects', 'Vector generation'],
        model: 'Firefly 3',
        tier: 'business'
    },
    {
        name: 'Ideogram',
        category: 'Image Generation',
        icon: '💭',
        description: 'AI image generator dengan kemampuan text rendering yang baik',
        pricing: 'Freemium',
        rating: 4.2,
        url: 'https://ideogram.ai',
        features: ['Text rendering', 'Typography', 'Logo design', 'Magic prompt'],
        model: 'Ideogram 2.0',
        tier: 'popular'
    },
    {
        name: 'Flux',
        category: 'Image Generation',
        icon: '⚡',
        description: 'AI image generator open-source dengan kualitas tinggi',
        pricing: 'Free',
        rating: 4.6,
        url: 'https://flux.ai',
        features: ['Open source', 'High quality', 'Fast generation', 'Multiple variants'],
        model: 'Flux.1',
        tier: 'emerging'
    },
    {
        name: 'Canva AI',
        category: 'Image Generation',
        icon: '🎨',
        description: 'AI design tools terintegrasi dengan platform Canva',
        pricing: 'Freemium',
        rating: 4.1,
        url: 'https://canva.com/ai',
        features: ['Design templates', 'Background removal', 'Magic resize', 'Brand kit'],
        model: 'Canva AI',
        tier: 'design'
    },
    {
        name: 'Playground AI',
        category: 'Image Generation',
        icon: '🎪',
        description: 'AI art generator dengan interface user-friendly',
        pricing: 'Freemium',
        rating: 4.0,
        url: 'https://playground.ai',
        features: ['Easy interface', 'Multiple models', 'Batch generation', 'Style mixing'],
        model: 'Multiple models',
        tier: 'popular'
    },
    {
        name: 'Artbreeder',
        category: 'Image Generation',
        icon: '🧬',
        description: 'AI image breeding platform untuk character dan landscape creation',
        pricing: 'Freemium',
        rating: 3.9,
        url: 'https://artbreeder.com',
        features: ['Image breeding', 'Character creation', 'Landscape generation', 'Collaborative'],
        model: 'GANs',
        tier: 'emerging'
    },
    {
        name: 'NightCafe',
        category: 'Image Generation',
        icon: '🌙',
        description: 'AI art generator dengan komunitas dan daily challenges',
        pricing: 'Freemium',
        rating: 4.0,
        url: 'https://nightcafe.studio',
        features: ['Community features', 'Daily challenges', 'Multiple algorithms', 'Print service'],
        model: 'Multiple models',
        tier: 'popular'
    },
    {
        name: 'Craiyon',
        category: 'Image Generation',
        icon: '🖍️',
        description: 'AI image generator gratis dengan akses unlimited',
        pricing: 'Free',
        rating: 3.8,
        url: 'https://craiyon.com',
        features: ['Free unlimited', 'Simple interface', 'Quick generation', 'No signup required'],
        model: 'DALL-E mini',
        tier: 'emerging'
    },

    // VIDEO GENERATION TOOLS
    {
        name: 'Runway ML',
        category: 'Video Generation',
        icon: '🎬',
        description: 'AI video generator profesional dengan motion control canggih',
        pricing: 'Freemium',
        rating: 4.6,
        url: 'https://runwayml.com',
        features: ['Text-to-video', 'Motion brush', 'Lip-sync', '4K resolution'],
        model: 'Gen-3 Alpha',
        tier: 'top'
    },
    {
        name: 'Luma Labs Dream Machine',
        category: 'Video Generation',
        icon: '💫',
        description: 'AI video generator dengan keyframe control dan motion physics',
        pricing: 'Freemium',
        rating: 4.5,
        url: 'https://lumalabs.ai',
        features: ['Keyframe control', 'Natural motion', 'Fast generation', 'Image-to-video'],
        model: 'Dream Machine',
        tier: 'top'
    },
    {
        name: 'Pika Labs',
        category: 'Video Generation',
        icon: '⚡',
        description: 'AI video generator dengan interface sederhana dan hasil berkualitas',
        pricing: 'Freemium',
        rating: 4.4,
        url: 'https://pika.art',
        features: ['Text-to-video', 'Image animation', 'Style transfer', 'Easy interface'],
        model: 'Pika 1.0',
        tier: 'popular'
    },
    {
        name: 'Haiper',
        category: 'Video Generation',
        icon: '🚀',
        description: 'AI video generator gratis dengan kualitas tinggi',
        pricing: 'Free',
        rating: 4.3,
        url: 'https://haiper.ai',
        features: ['Free generation', 'HD quality', 'Multiple styles', 'Community features'],
        model: 'Haiper 2.0',
        tier: 'popular'
    },
    {
        name: 'Kling AI',
        category: 'Video Generation',
        icon: '🎯',
        description: 'AI video generator dari China dengan kemampuan motion realistis',
        pricing: 'Freemium',
        rating: 4.2,
        url: 'https://klingai.kuaishou.com',
        features: ['Realistic motion', 'Long videos', 'Character consistency', 'Physics simulation'],
        model: 'Kling',
        tier: 'emerging'
    },
    {
        name: 'Stable Video Diffusion',
        category: 'Video Generation',
        icon: '🎥',
        description: 'Open-source AI video generator dari Stability AI',
        pricing: 'Free',
        rating: 4.1,
        url: 'https://stability.ai/stable-video',
        features: ['Open source', 'Image-to-video', 'Customizable', 'Research focused'],
        model: 'SVD',
        tier: 'emerging'
    },
    {
        name: 'Invideo AI',
        category: 'Video Generation',
        icon: '📹',
        description: 'AI video creator untuk marketing dan social media content',
        pricing: 'Freemium',
        rating: 4.0,
        url: 'https://invideo.io/ai',
        features: ['Marketing videos', 'Social media content', 'Templates', 'Voice-over'],
        model: 'InVideo AI',
        tier: 'business'
    },
    {
        name: 'Pictory',
        category: 'Video Generation',
        icon: '📖',
        description: 'AI video generator dari text dan artikel untuk content marketing',
        pricing: 'Paid',
        rating: 3.9,
        url: 'https://pictory.ai',
        features: ['Text-to-video', 'Article conversion', 'Auto-captions', 'Stock footage'],
        model: 'Pictory AI',
        tier: 'business'
    },
    {
        name: 'Synthesia',
        category: 'Video Generation',
        icon: '🎭',
        description: 'AI video presenter untuk membuat video training dan presentasi',
        pricing: 'Paid',
        rating: 4.3,
        url: 'https://synthesia.io',
        features: ['AI avatars', 'Multiple languages', 'Custom avatars', 'Video templates'],
        model: 'Synthesia AI',
        tier: 'business'
    },
    {
        name: 'HeyGen',
        category: 'Video Generation',
        icon: '👋',
        description: 'AI avatar video generator untuk business dan marketing',
        pricing: 'Freemium',
        rating: 4.2,
        url: 'https://heygen.com',
        features: ['AI avatars', 'Voice cloning', 'Multiple languages', 'Custom backgrounds'],
        model: 'HeyGen AI',
        tier: 'business'
    },

    // AUDIO GENERATION TOOLS
    {
        name: 'ElevenLabs',
        category: 'Audio Generation',
        icon: '🎤',
        description: 'AI voice generator terbaik dengan cloning dan synthesis berkualitas tinggi',
        pricing: 'Freemium',
        rating: 4.8,
        url: 'https://elevenlabs.io',
        features: ['Voice cloning', 'Text-to-speech', 'Multiple languages', 'Emotional control'],
        model: 'ElevenLabs TTS',
        tier: 'top'
    },
    {
        name: 'Suno',
        category: 'Audio Generation',
        icon: '🎵',
        description: 'AI music generator untuk membuat lagu lengkap dengan lirik dan vokal',
        pricing: 'Freemium',
        rating: 4.6,
        url: 'https://suno.ai',
        features: ['Full song generation', 'Lyrics creation', 'Multiple genres', 'Vocal synthesis'],
        model: 'Suno v3',
        tier: 'top'
    },
    {
        name: 'Udio',
        category: 'Audio Generation',
        icon: '🎼',
        description: 'AI music generator dengan kualitas audio profesional',
        pricing: 'Freemium',
        rating: 4.5,
        url: 'https://udio.ai',
        features: ['Professional quality', 'Genre variety', 'Stem separation', 'Extended generation'],
        model: 'Udio v1.5',
        tier: 'top'
    },
    {
        name: 'Mubert',
        category: 'Audio Generation',
        icon: '🎧',
        description: 'AI music generator untuk background music dan streaming',
        pricing: 'Freemium',
        rating: 4.3,
        url: 'https://mubert.com',
        features: ['Royalty-free music', 'Real-time generation', 'API access', 'Mood-based'],
        model: 'Mubert AI',
        tier: 'business'
    },
    {
        name: 'SOUNDRAW',
        category: 'Audio Generation',
        icon: '🎹',
        description: 'AI music generator dengan customization dan royalty-free licensing',
        pricing: 'Paid',
        rating: 4.2,
        url: 'https://soundraw.io',
        features: ['Customizable music', 'Royalty-free', 'Multiple instruments', 'Commercial use'],
        model: 'SOUNDRAW AI',
        tier: 'business'
    },
    {
        name: 'Speechify',
        category: 'Audio Generation',
        icon: '📢',
        description: 'AI text-to-speech dengan natural voices dan speed control',
        pricing: 'Freemium',
        rating: 4.4,
        url: 'https://speechify.com',
        features: ['Natural voices', 'Speed control', 'Multiple languages', 'Document reading'],
        model: 'Speechify AI',
        tier: 'popular'
    },
    {
        name: 'Descript',
        category: 'Audio Generation',
        icon: '🎙️',
        description: 'AI audio editing dengan voice cloning dan transcription',
        pricing: 'Freemium',
        rating: 4.3,
        url: 'https://descript.com',
        features: ['Voice cloning', 'Audio editing', 'Transcription', 'Overdub'],
        model: 'Descript AI',
        tier: 'popular'
    },
    {
        name: 'Resemble AI',
        category: 'Audio Generation',
        icon: '🔊',
        description: 'AI voice generator untuk custom voice creation dan cloning',
        pricing: 'Paid',
        rating: 4.1,
        url: 'https://resemble.ai',
        features: ['Custom voices', 'Voice cloning', 'Real-time synthesis', 'API access'],
        model: 'Resemble AI',
        tier: 'business'
    },
    {
        name: 'Boomy',
        category: 'Audio Generation',
        icon: '💥',
        description: 'AI music creation platform untuk instant song generation',
        pricing: 'Freemium',
        rating: 3.9,
        url: 'https://boomy.com',
        features: ['Instant songs', 'Multiple genres', 'Monetization', 'Social features'],
        model: 'Boomy AI',
        tier: 'emerging'
    },
    {
        name: 'AIVA',
        category: 'Audio Generation',
        icon: '🎻',
        description: 'AI composer untuk classical dan cinematic music creation',
        pricing: 'Freemium',
        rating: 4.0,
        url: 'https://aiva.ai',
        features: ['Classical music', 'Cinematic scores', 'MIDI export', 'Copyright ownership'],
        model: 'AIVA',
        tier: 'business'
    },

    // CODING & DESIGN TOOLS
    {
        name: 'GitHub Copilot',
        category: 'Coding & Design',
        icon: '💻',
        description: 'AI coding assistant terbaik untuk developers dengan contextual suggestions',
        pricing: 'Paid',
        rating: 4.7,
        url: 'https://github.com/features/copilot',
        features: ['Code completion', 'Multiple languages', 'IDE integration', 'Chat interface'],
        model: 'Codex, GPT-4',
        tier: 'top'
    },
    {
        name: 'Cursor',
        category: 'Coding & Design',
        icon: '⚡',
        description: 'AI-powered code editor dengan kemampuan editing dan generation canggih',
        pricing: 'Freemium',
        rating: 4.6,
        url: 'https://cursor.sh',
        features: ['AI code editing', 'Natural language commands', 'Codebase understanding', 'Pair programming'],
        model: 'GPT-4, Claude',
        tier: 'top'
    },
    {
        name: 'Tabnine',
        category: 'Coding & Design',
        icon: '🔮',
        description: 'AI code completion dengan support untuk semua bahasa programming',
        pricing: 'Freemium',
        rating: 4.4,
        url: 'https://tabnine.com',
        features: ['Code completion', 'All languages', 'Local models', 'Team training'],
        model: 'Tabnine AI',
        tier: 'popular'
    },
    {
        name: 'Replit Ghostwriter',
        category: 'Coding & Design',
        icon: '👻',
        description: 'AI coding assistant terintegrasi dengan Replit IDE',
        pricing: 'Freemium',
        rating: 4.3,
        url: 'https://replit.com/ai',
        features: ['Code generation', 'Debugging', 'Explanation', 'Replit integration'],
        model: 'Multiple models',
        tier: 'popular'
    },
    {
        name: 'Figma AI',
        category: 'Coding & Design',
        icon: '🎨',
        description: 'AI design assistant untuk prototyping dan UI/UX design',
        pricing: 'Freemium',
        rating: 4.2,
        url: 'https://figma.com',
        features: ['Design generation', 'Auto-layout', 'Component creation', 'Design systems'],
        model: 'Figma AI',
        tier: 'design'
    },
    {
        name: 'CodeT5',
        category: 'Coding & Design',
        icon: '🔧',
        description: 'AI code generation model untuk multiple programming tasks',
        pricing: 'Free',
        rating: 4.1,
        url: 'https://huggingface.co/Salesforce/codet5-large',
        features: ['Code generation', 'Code summarization', 'Bug fixing', 'Open source'],
        model: 'CodeT5',
        tier: 'emerging'
    },
    {
        name: 'Amazon CodeWhisperer',
        category: 'Coding & Design',
        icon: '🌐',
        description: 'AI coding companion dari Amazon untuk AWS development',
        pricing: 'Freemium',
        rating: 4.0,
        url: 'https://aws.amazon.com/codewhisperer',
        features: ['AWS integration', 'Security scanning', 'Multiple IDEs', 'Reference tracking'],
        model: 'CodeWhisperer',
        tier: 'business'
    },
    {
        name: 'Codeium',
        category: 'Coding & Design',
        icon: '🚀',
        description: 'AI coding assistant gratis dengan support untuk 70+ bahasa',
        pricing: 'Free',
        rating: 4.2,
        url: 'https://codeium.com',
        features: ['70+ languages', 'IDE integration', 'Chat interface', 'Free forever'],
        model: 'Codeium AI',
        tier: 'popular'
    },
    {
        name: 'Framer AI',
        category: 'Coding & Design',
        icon: '🖼️',
        description: 'AI website builder dengan design-to-code capabilities',
        pricing: 'Freemium',
        rating: 4.3,
        url: 'https://framer.com/ai',
        features: ['Website generation', 'Design-to-code', 'Responsive design', 'CMS integration'],
        model: 'Framer AI',
        tier: 'design'
    },
    {
        name: 'Uizard',
        category: 'Coding & Design',
        icon: '🎯',
        description: 'AI design tool untuk rapid prototyping dan wireframing',
        pricing: 'Freemium',
        rating: 4.0,
        url: 'https://uizard.io',
        features: ['Rapid prototyping', 'Wireframing', 'Design generation', 'Collaboration'],
        model: 'Uizard AI',
        tier: 'design'
    },

    // PRODUCTIVITY & WORKFLOW TOOLS
    {
        name: 'Notion AI',
        category: 'Productivity',
        icon: '📝',
        description: 'AI assistant terintegrasi dengan workspace Notion untuk produktivitas',
        pricing: 'Freemium',
        rating: 4.5,
        url: 'https://notion.so/ai',
        features: ['Writing assistance', 'Data analysis', 'Task automation', 'Knowledge management'],
        model: 'Multiple models',
        tier: 'top'
    },
    {
        name: 'Zapier AI',
        category: 'Productivity',
        icon: '🔗',
        description: 'AI automation platform untuk menghubungkan aplikasi dan workflow',
        pricing: 'Freemium',
        rating: 4.4,
        url: 'https://zapier.com/ai',
        features: ['Workflow automation', 'App integration', 'AI triggers', 'No-code automation'],
        model: 'Zapier AI',
        tier: 'business'
    },
    {
        name: 'Bardeen',
        category: 'Productivity',
        icon: '🤖',
        description: 'AI automation tool untuk browser dan desktop workflows',
        pricing: 'Freemium',
        rating: 4.2,
        url: 'https://bardeen.ai',
        features: ['Browser automation', 'Data scraping', 'Workflow builder', 'AI actions'],
        model: 'Bardeen AI',
        tier: 'productivity'
    },
    {
        name: 'Motion',
        category: 'Productivity',
        icon: '📅',
        description: 'AI calendar dan task management untuk optimasi produktivitas',
        pricing: 'Paid',
        rating: 4.1,
        url: 'https://usemotion.com',
        features: ['Smart scheduling', 'Task prioritization', 'Calendar optimization', 'Team coordination'],
        model: 'Motion AI',
        tier: 'productivity'
    },
    {
        name: 'Otter.ai',
        category: 'Productivity',
        icon: '🦦',
        description: 'AI meeting transcription dan note-taking assistant',
        pricing: 'Freemium',
        rating: 4.3,
        url: 'https://otter.ai',
        features: ['Meeting transcription', 'Real-time notes', 'Speaker identification', 'Action items'],
        model: 'Otter AI',
        tier: 'popular'
    },
    {
        name: 'Calendly AI',
        category: 'Productivity',
        icon: '📆',
        description: 'AI scheduling assistant untuk meeting optimization',
        pricing: 'Freemium',
        rating: 4.2,
        url: 'https://calendly.com',
        features: ['Smart scheduling', 'Meeting optimization', 'Buffer times', 'Availability routing'],
        model: 'Calendly AI',
        tier: 'business'
    },
    {
        name: 'Superhuman',
        category: 'Productivity',
        icon: '⚡',
        description: 'AI-powered email client untuk faster email management',
        pricing: 'Paid',
        rating: 4.4,
        url: 'https://superhuman.com',
        features: ['Email triage', 'Smart compose', 'Follow-up reminders', 'Keyboard shortcuts'],
        model: 'Superhuman AI',
        tier: 'business'
    },
    {
        name: 'Reclaim.ai',
        category: 'Productivity',
        icon: '🔄',
        description: 'AI calendar assistant untuk time blocking dan focus time',
        pricing: 'Freemium',
        rating: 4.1,
        url: 'https://reclaim.ai',
        features: ['Time blocking', 'Focus time', 'Habit scheduling', 'Buffer time'],
        model: 'Reclaim AI',
        tier: 'productivity'
    },
    {
        name: 'Clockify AI',
        category: 'Productivity',
        icon: '⏰',
        description: 'AI time tracking dengan automatic categorization',
        pricing: 'Freemium',
        rating: 4.0,
        url: 'https://clockify.me',
        features: ['Automatic tracking', 'Project categorization', 'Time insights', 'Productivity analytics'],
        model: 'Clockify AI',
        tier: 'productivity'
    },
    {
        name: 'Todoist AI',
        category: 'Productivity',
        icon: '✅',
        description: 'AI task management dengan smart scheduling dan prioritization',
        pricing: 'Freemium',
        rating: 4.2,
        url: 'https://todoist.com',
        features: ['Smart scheduling', 'Task prioritization', 'Natural language processing', 'Project templates'],
        model: 'Todoist AI',
        tier: 'popular'
    },

    // ADDITIONAL SPECIALIZED TOOLS
    {
        name: 'Loom AI',
        category: 'Productivity',
        icon: '🎥',
        description: 'AI video messaging dengan auto-transcription dan summaries',
        pricing: 'Freemium',
        rating: 4.3,
        url: 'https://loom.com',
        features: ['Video transcription', 'Auto-summaries', 'Action items', 'Video editing'],
        model: 'Loom AI',
        tier: 'business'
    },
    {
        name: 'Krisp',
        category: 'Audio Generation',
        icon: '🔇',
        description: 'AI noise cancellation untuk calls dan recordings',
        pricing: 'Freemium',
        rating: 4.4,
        url: 'https://krisp.ai',
        features: ['Noise cancellation', 'Echo removal', 'Voice clarity', 'Meeting insights'],
        model: 'Krisp AI',
        tier: 'business'
    },
    {
        name: 'Gamma',
        category: 'Productivity',
        icon: '📊',
        description: 'AI presentation maker dengan design automation',
        pricing: 'Freemium',
        rating: 4.2,
        url: 'https://gamma.app',
        features: ['Auto-design', 'Content generation', 'Interactive elements', 'Brand consistency'],
        model: 'Gamma AI',
        tier: 'design'
    },
    {
        name: 'Beautiful.AI',
        category: 'Productivity',
        icon: '🎨',
        description: 'AI presentation software dengan smart design suggestions',
        pricing: 'Freemium',
        rating: 4.1,
        url: 'https://beautiful.ai',
        features: ['Smart templates', 'Design suggestions', 'Brand compliance', 'Collaboration'],
        model: 'Beautiful AI',
        tier: 'design'
    },
    {
        name: 'Tome',
        category: 'Productivity',
        icon: '📖',
        description: 'AI storytelling platform untuk presentations dan documents',
        pricing: 'Freemium',
        rating: 4.0,
        url: 'https://tome.app',
        features: ['Story generation', 'Auto-layout', 'Interactive content', 'AI images'],
        model: 'Tome AI',
        tier: 'design'
    },
    {
        name: 'Mem',
        category: 'Productivity',
        icon: '🧠',
        description: 'AI note-taking dengan automatic organization dan connections',
        pricing: 'Freemium',
        rating: 3.9,
        url: 'https://mem.ai',
        features: ['Auto-organization', 'Smart connections', 'Knowledge graph', 'AI search'],
        model: 'Mem AI',
        tier: 'emerging'
    },
    {
        name: 'Obsidian AI',
        category: 'Productivity',
        icon: '💎',
        description: 'AI-enhanced knowledge management dengan graph connections',
        pricing: 'Freemium',
        rating: 4.3,
        url: 'https://obsidian.md',
        features: ['Knowledge graphs', 'Smart linking', 'Plugin ecosystem', 'Local storage'],
        model: 'Various plugins',
        tier: 'popular'
    },
    {
        name: 'Roam Research',
        category: 'Productivity',
        icon: '🕸️',
        description: 'AI-powered networked thought tool untuk research dan writing',
        pricing: 'Paid',
        rating: 4.0,
        url: 'https://roamresearch.com',
        features: ['Bi-directional linking', 'Graph database', 'Block references', 'Daily notes'],
        model: 'Roam AI',
        tier: 'emerging'
    },
    {
        name: 'Logseq',
        category: 'Productivity',
        icon: '📝',
        description: 'Open-source AI knowledge management dengan privacy focus',
        pricing: 'Free',
        rating: 4.1,
        url: 'https://logseq.com',
        features: ['Local-first', 'Block-based', 'Graph view', 'Plugin support'],
        model: 'Open source',
        tier: 'emerging'
    },
    {
        name: 'Reflect',
        category: 'Productivity',
        icon: '🪞',
        description: 'AI note-taking dengan GPT integration dan backlinking',
        pricing: 'Paid',
        rating: 4.2,
        url: 'https://reflect.app',
        features: ['GPT integration', 'Backlinks', 'End-to-end encryption', 'Web clipper'],
        model: 'GPT-based',
        tier: 'business'
    }
];

// Additional data structures for better organization
const categories = {
    'text': {
        name: 'Text Generation',
        icon: '✍️',
        description: 'AI tools untuk menulis, editing, dan content creation',
        tools: aiToolsData.filter(tool => tool.category === 'Text Generation')
    },
    'image': {
        name: 'Image Generation',
        icon: '🎨',
        description: 'AI tools untuk membuat dan mengedit gambar',
        tools: aiToolsData.filter(tool => tool.category === 'Image Generation')
    },
    'video': {
        name: 'Video Generation',
        icon: '🎬',
        description: 'AI tools untuk membuat dan mengedit video',
        tools: aiToolsData.filter(tool => tool.category === 'Video Generation')
    },
    'audio': {
        name: 'Audio Generation',
        icon: '🎵',
        description: 'AI tools untuk musik, voice, dan audio processing',
        tools: aiToolsData.filter(tool => tool.category === 'Audio Generation')
    },
    'coding': {
        name: 'Coding & Design',
        icon: '💻',
        description: 'AI tools untuk programming dan design',
        tools: aiToolsData.filter(tool => tool.category === 'Coding & Design')
    },
    'productivity': {
        name: 'Productivity',
        icon: '⚡',
        description: 'AI tools untuk workflow dan automation',
        tools: aiToolsData.filter(tool => tool.category === 'Productivity')
    }
};

const featuredTools = aiToolsData.filter(tool => tool.tier === 'top').slice(0, 12);

const pricingTiers = {
    'free': aiToolsData.filter(tool => tool.pricing === 'Free'),
    'freemium': aiToolsData.filter(tool => tool.pricing === 'Freemium'),
    'paid': aiToolsData.filter(tool => tool.pricing === 'Paid')
};

// Statistics
const stats = {
    totalTools: aiToolsData.length,
    categoriesCount: Object.keys(categories).length,
    freeTools: pricingTiers.free.length,
    freemiumTools: pricingTiers.freemium.length,
    paidTools: pricingTiers.paid.length,
    averageRating: (aiToolsData.reduce((sum, tool) => sum + tool.rating, 0) / aiToolsData.length).toFixed(1)
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        aiToolsData,
        categories,
        featuredTools,
        pricingTiers,
        stats
    };
}

// Global variables for browser use
window.aiToolsData = aiToolsData;
window.categories = categories;
window.featuredTools = featuredTools;
window.pricingTiers = pricingTiers;
window.stats = stats;

console.log(`🤖 AI Portal Data Loaded: ${stats.totalTools} tools across ${stats.categoriesCount} categories`);
console.log(`📊 Distribution: ${stats.freeTools} Free, ${stats.freemiumTools} Freemium, ${stats.paidTools} Paid`);
console.log(`⭐ Average Rating: ${stats.averageRating}/5.0`);