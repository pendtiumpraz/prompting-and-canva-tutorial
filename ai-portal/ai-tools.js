const aiToolsData = [
    // Text Generation Tools
    {
        name: "ChatGPT",
        description: "Advanced AI chatbot for conversations, writing, and problem-solving",
        category: "Text Generation",
        url: "https://chat.openai.com",
        icon: "🤖",
        rating: 4.9,
        tags: ["Popular", "Free"]
    },
    {
        name: "Claude",
        description: "AI assistant for analysis, writing, math, coding, and creative tasks",
        category: "Text Generation",
        url: "https://claude.ai",
        icon: "🧠",
        rating: 4.8,
        tags: ["Advanced", "Free"]
    },
    {
        name: "Gemini",
        description: "Google's AI for text generation, analysis, and multimodal tasks",
        category: "Text Generation",
        url: "https://gemini.google.com",
        icon: "💎",
        rating: 4.7,
        tags: ["Google", "Multimodal"]
    },
    {
        name: "Copy.ai",
        description: "AI copywriting tool for marketing content and social media",
        category: "Text Generation",
        url: "https://copy.ai",
        icon: "📝",
        rating: 4.5,
        tags: ["Marketing", "Freemium"]
    },
    {
        name: "Jasper",
        description: "AI writing assistant for content creation and marketing",
        category: "Text Generation",
        url: "https://jasper.ai",
        icon: "✨",
        rating: 4.6,
        tags: ["Premium", "Business"]
    },
    {
        name: "Writesonic",
        description: "AI writing tool for articles, ads, and website copy",
        category: "Text Generation",
        url: "https://writesonic.com",
        icon: "🚀",
        rating: 4.4,
        tags: ["Content", "SEO"]
    },
    {
        name: "Grammarly",
        description: "AI-powered writing assistant for grammar and style",
        category: "Text Generation",
        url: "https://grammarly.com",
        icon: "📚",
        rating: 4.7,
        tags: ["Grammar", "Popular"]
    },
    {
        name: "QuillBot",
        description: "AI paraphrasing and writing enhancement tool",
        category: "Text Generation",
        url: "https://quillbot.com",
        icon: "🪶",
        rating: 4.3,
        tags: ["Paraphrasing", "Free"]
    },
    {
        name: "Notion AI",
        description: "AI writing assistant integrated into Notion workspace",
        category: "Text Generation",
        url: "https://notion.so"
    },
    {
        name: "Rytr",
        description: "AI writing assistant for content creation in multiple formats",
        category: "Text Generation",
        url: "https://rytr.me"
    },
    {
        name: "ContentBot",
        description: "AI content generator for blogs, ads, and social media",
        category: "Text Generation",
        url: "https://contentbot.ai"
    },
    {
        name: "Wordtune",
        description: "AI writing companion for rewriting and improving text",
        category: "Text Generation",
        url: "https://wordtune.com"
    },
    {
        name: "Anyword",
        description: "AI copywriting platform with performance prediction",
        category: "Text Generation",
        url: "https://anyword.com"
    },
    {
        name: "Peppertype",
        description: "AI content assistant for marketing and business writing",
        category: "Text Generation",
        url: "https://peppertype.ai"
    },
    {
        name: "Copysmith",
        description: "AI copywriting tool for ecommerce and marketing",
        category: "Text Generation",
        url: "https://copysmith.ai"
    },
    {
        name: "Sudowrite",
        description: "AI writing partner for creative fiction and storytelling",
        category: "Text Generation",
        url: "https://sudowrite.com"
    },
    {
        name: "ShortlyAI",
        description: "AI writing assistant for overcoming writer's block",
        category: "Text Generation",
        url: "https://shortlyai.com"
    },
    {
        name: "Frase",
        description: "AI content optimization and SEO writing tool",
        category: "Text Generation",
        url: "https://frase.io"
    },
    {
        name: "Article Forge",
        description: "AI article generator for automated content creation",
        category: "Text Generation",
        url: "https://articleforge.com"
    },
    {
        name: "Textio",
        description: "AI writing platform for inclusive and effective communication",
        category: "Text Generation",
        url: "https://textio.com"
    },
    {
        name: "Lex",
        description: "AI-powered word processor for writers",
        category: "Text Generation",
        url: "https://lex.page"
    },
    {
        name: "Compose AI",
        description: "AI writing assistant browser extension",
        category: "Text Generation",
        url: "https://compose.ai"
    },
    {
        name: "Hypotenuse AI",
        description: "AI content generator for ecommerce and marketing",
        category: "Text Generation",
        url: "https://hypotenuse.ai"
    },
    {
        name: "Simplified",
        description: "AI writing tool with design and social media features",
        category: "Text Generation",
        url: "https://simplified.com"
    },
    {
        name: "Outwrite",
        description: "AI writing assistant for grammar and style improvement",
        category: "Text Generation",
        url: "https://outwrite.com"
    },

    // Image Generation Tools
    {
        name: "DALL-E 3",
        description: "OpenAI's advanced AI image generator from text descriptions",
        category: "Image Generation",
        url: "https://openai.com/dall-e-3"
    },
    {
        name: "Midjourney",
        description: "AI art generator creating stunning images from text prompts",
        category: "Image Generation",
        url: "https://midjourney.com"
    },
    {
        name: "Stable Diffusion",
        description: "Open-source AI image generator with high-quality outputs",
        category: "Image Generation",
        url: "https://stability.ai"
    },
    {
        name: "Adobe Firefly",
        description: "Adobe's AI image generator integrated with Creative Suite",
        category: "Image Generation",
        url: "https://firefly.adobe.com"
    },
    {
        name: "Canva AI",
        description: "AI-powered design tool with image generation capabilities",
        category: "Image Generation",
        url: "https://canva.com"
    },
    {
        name: "Leonardo AI",
        description: "AI art generator focused on game assets and creative content",
        category: "Image Generation",
        url: "https://leonardo.ai"
    },
    {
        name: "Playground AI",
        description: "Free AI image generator with multiple models",
        category: "Image Generation",
        url: "https://playgroundai.com"
    },
    {
        name: "Artbreeder",
        description: "AI tool for blending and evolving images",
        category: "Image Generation",
        url: "https://artbreeder.com"
    },
    {
        name: "NightCafe",
        description: "AI art generator with multiple algorithms and styles",
        category: "Image Generation",
        url: "https://nightcafe.studio"
    },
    {
        name: "Runway ML",
        description: "AI creative suite for image and video generation",
        category: "Image Generation",
        url: "https://runwayml.com"
    },
    {
        name: "DeepAI",
        description: "AI image generator with various artistic styles",
        category: "Image Generation",
        url: "https://deepai.org"
    },
    {
        name: "Craiyon",
        description: "Free AI image generator formerly known as DALL-E mini",
        category: "Image Generation",
        url: "https://craiyon.com"
    },
    {
        name: "DreamStudio",
        description: "Stability AI's interface for Stable Diffusion",
        category: "Image Generation",
        url: "https://dreamstudio.ai"
    },
    {
        name: "Lexica",
        description: "AI art search engine and generator",
        category: "Image Generation",
        url: "https://lexica.art"
    },
    {
        name: "BlueWillow",
        description: "Free AI image generator with Discord integration",
        category: "Image Generation",
        url: "https://bluewillow.ai"
    },
    {
        name: "Photosonic",
        description: "AI image generator by Writesonic",
        category: "Image Generation",
        url: "https://photosonic.writesonic.com"
    },
    {
        name: "Starryai",
        description: "AI art generator app for mobile and web",
        category: "Image Generation",
        url: "https://starryai.com"
    },
    {
        name: "WOMBO Dream",
        description: "AI art generator app with various artistic styles",
        category: "Image Generation",
        url: "https://dream.ai"
    },
    {
        name: "Fotor AI",
        description: "AI photo editor and generator with design tools",
        category: "Image Generation",
        url: "https://fotor.com"
    },
    {
        name: "Picso",
        description: "AI art generator with anime and realistic styles",
        category: "Image Generation",
        url: "https://picso.ai"
    },
    {
        name: "Hotpot AI",
        description: "AI image generator and photo editor",
        category: "Image Generation",
        url: "https://hotpot.ai"
    },
    {
        name: "CF Spark",
        description: "Creative Fabrica's AI image generator",
        category: "Image Generation",
        url: "https://spark.creativefabrica.com"
    },
    {
        name: "Jasper Art",
        description: "AI art generator integrated with Jasper writing platform",
        category: "Image Generation",
        url: "https://jasper.ai/art"
    },
    {
        name: "Imagine by Magic Studio",
        description: "AI image generator with editing capabilities",
        category: "Image Generation",
        url: "https://magicstudio.com"
    },
    {
        name: "Bing Image Creator",
        description: "Microsoft's AI image generator powered by DALL-E",
        category: "Image Generation",
        url: "https://bing.com/create"
    },

    // Video Generation Tools
    {
        name: "Runway Gen-2",
        description: "AI video generator creating videos from text and images",
        category: "Video Generation",
        url: "https://runwayml.com"
    },
    {
        name: "Pika Labs",
        description: "AI video generator with text-to-video capabilities",
        category: "Video Generation",
        url: "https://pika.art"
    },
    {
        name: "Stable Video Diffusion",
        description: "Stability AI's video generation model",
        category: "Video Generation",
        url: "https://stability.ai"
    },
    {
        name: "Synthesia",
        description: "AI video generator with virtual presenters",
        category: "Video Generation",
        url: "https://synthesia.io"
    },
    {
        name: "D-ID",
        description: "AI video generator for talking head videos",
        category: "Video Generation",
        url: "https://d-id.com"
    },
    {
        name: "HeyGen",
        description: "AI video generator with avatar creation",
        category: "Video Generation",
        url: "https://heygen.com"
    },
    {
        name: "Luma AI",
        description: "AI video generator with 3D scene creation",
        category: "Video Generation",
        url: "https://lumalabs.ai"
    },
    {
        name: "Kaiber",
        description: "AI video generator for music videos and animations",
        category: "Video Generation",
        url: "https://kaiber.ai"
    },
    {
        name: "Pictory",
        description: "AI video creator from text and articles",
        category: "Video Generation",
        url: "https://pictory.ai"
    },
    {
        name: "InVideo AI",
        description: "AI video generator with templates and editing",
        category: "Video Generation",
        url: "https://invideo.io"
    },
    {
        name: "Lumen5",
        description: "AI video creator for social media content",
        category: "Video Generation",
        url: "https://lumen5.com"
    },
    {
        name: "Fliki",
        description: "AI video generator with text-to-speech",
        category: "Video Generation",
        url: "https://fliki.ai"
    },
    {
        name: "Steve AI",
        description: "AI video maker for animated and live-action videos",
        category: "Video Generation",
        url: "https://steve.ai"
    },
    {
        name: "Animoto",
        description: "AI-powered video creation platform",
        category: "Video Generation",
        url: "https://animoto.com"
    },
    {
        name: "Kapwing",
        description: "Online video editor with AI features",
        category: "Video Generation",
        url: "https://kapwing.com"
    },
    {
        name: "Clipchamp",
        description: "Microsoft's video editor with AI capabilities",
        category: "Video Generation",
        url: "https://clipchamp.com"
    },
    {
        name: "Wondershare Filmora",
        description: "Video editor with AI-powered features",
        category: "Video Generation",
        url: "https://filmora.wondershare.com"
    },
    {
        name: "Descript",
        description: "AI video editor with text-based editing",
        category: "Video Generation",
        url: "https://descript.com"
    },
    {
        name: "Colossyan",
        description: "AI video generator with virtual actors",
        category: "Video Generation",
        url: "https://colossyan.com"
    },
    {
        name: "Hour One",
        description: "AI video generator for business presentations",
        category: "Video Generation",
        url: "https://hourone.ai"
    },

    // Audio Generation Tools
    {
        name: "ElevenLabs",
        description: "AI voice generator with realistic speech synthesis",
        category: "Audio Generation",
        url: "https://elevenlabs.io"
    },
    {
        name: "Murf",
        description: "AI voice generator for voiceovers and narration",
        category: "Audio Generation",
        url: "https://murf.ai"
    },
    {
        name: "Speechify",
        description: "AI text-to-speech tool for reading assistance",
        category: "Audio Generation",
        url: "https://speechify.com"
    },
    {
        name: "AIVA",
        description: "AI music composer for soundtracks and compositions",
        category: "Audio Generation",
        url: "https://aiva.ai"
    },
    {
        name: "Soundraw",
        description: "AI music generator for royalty-free tracks",
        category: "Audio Generation",
        url: "https://soundraw.io"
    },
    {
        name: "Boomy",
        description: "AI music creation platform for instant songs",
        category: "Audio Generation",
        url: "https://boomy.com"
    },
    {
        name: "Amper Music",
        description: "AI music composition for content creators",
        category: "Audio Generation",
        url: "https://ampermusic.com"
    },
    {
        name: "Jukebox by OpenAI",
        description: "AI music generator with lyrics and vocals",
        category: "Audio Generation",
        url: "https://openai.com/jukebox"
    },
    {
        name: "Beatoven.ai",
        description: "AI music generator for video content",
        category: "Audio Generation",
        url: "https://beatoven.ai"
    },
    {
        name: "Endel",
        description: "AI-powered adaptive music for focus and relaxation",
        category: "Audio Generation",
        url: "https://endel.io"
    },
    {
        name: "Brain.fm",
        description: "AI-generated music for productivity and wellness",
        category: "Audio Generation",
        url: "https://brain.fm"
    },
    {
        name: "Lalal.ai",
        description: "AI vocal and instrumental track separator",
        category: "Audio Generation",
        url: "https://lalal.ai"
    },
    {
        name: "Spleeter",
        description: "AI audio source separation by Deezer",
        category: "Audio Generation",
        url: "https://github.com/deezer/spleeter"
    },
    {
        name: "Resemble AI",
        description: "AI voice cloning and speech synthesis",
        category: "Audio Generation",
        url: "https://resemble.ai"
    },
    {
        name: "Replica Studios",
        description: "AI voice actors for games and films",
        category: "Audio Generation",
        url: "https://replicastudios.com"
    },
    {
        name: "Voicemod",
        description: "AI voice changer and effects",
        category: "Audio Generation",
        url: "https://voicemod.net"
    },
    {
        name: "Krisp",
        description: "AI noise cancellation for calls",
        category: "Audio Generation",
        url: "https://krisp.ai"
    },
    {
        name: "Adobe Podcast",
        description: "AI audio enhancement and editing",
        category: "Audio Generation",
        url: "https://podcast.adobe.com"
    },
    {
        name: "Cleanvoice",
        description: "AI audio editing for podcasts",
        category: "Audio Generation",
        url: "https://cleanvoice.ai"
    },
    {
        name: "Podcastle",
        description: "AI podcast creation and editing platform",
        category: "Audio Generation",
        url: "https://podcastle.ai"
    },

    // Coding & Design Tools
    {
        name: "GitHub Copilot",
        description: "AI pair programmer for code completion and suggestions",
        category: "Coding & Design",
        url: "https://github.com/features/copilot"
    },
    {
        name: "Cursor",
        description: "AI-powered code editor with intelligent assistance",
        category: "Coding & Design",
        url: "https://cursor.sh"
    },
    {
        name: "Replit Ghostwriter",
        description: "AI coding assistant integrated into Replit IDE",
        category: "Coding & Design",
        url: "https://replit.com"
    },
    {
        name: "Tabnine",
        description: "AI code completion for multiple programming languages",
        category: "Coding & Design",
        url: "https://tabnine.com"
    },
    {
        name: "CodeT5",
        description: "AI model for code understanding and generation",
        category: "Coding & Design",
        url: "https://github.com/salesforce/CodeT5"
    },
    {
        name: "Figma AI",
        description: "AI-powered design features in Figma",
        category: "Coding & Design",
        url: "https://figma.com"
    },
    {
        name: "Framer AI",
        description: "AI website builder with design automation",
        category: "Coding & Design",
        url: "https://framer.com"
    },
    {
        name: "Webflow AI",
        description: "AI-assisted web design and development",
        category: "Coding & Design",
        url: "https://webflow.com"
    },
    {
        name: "Uizard",
        description: "AI design tool for rapid prototyping",
        category: "Coding & Design",
        url: "https://uizard.io"
    },
    {
        name: "Galileo AI",
        description: "AI interface design from text descriptions",
        category: "Coding & Design",
        url: "https://usegalileo.ai"
    },
    {
        name: "Locofy",
        description: "AI tool to convert designs to code",
        category: "Coding & Design",
        url: "https://locofy.ai"
    },
    {
        name: "Builder.io",
        description: "AI-powered visual development platform",
        category: "Coding & Design",
        url: "https://builder.io"
    },
    {
        name: "Anima",
        description: "AI tool to convert designs to responsive code",
        category: "Coding & Design",
        url: "https://animaapp.com"
    },
    {
        name: "Sketch2Code",
        description: "Microsoft's AI tool to convert sketches to HTML",
        category: "Coding & Design",
        url: "https://sketch2code.azurewebsites.net"
    },
    {
        name: "Zeplin",
        description: "Design handoff tool with AI-powered features",
        category: "Coding & Design",
        url: "https://zeplin.io"
    },
    {
        name: "Codeium",
        description: "Free AI code completion and chat assistant",
        category: "Coding & Design",
        url: "https://codeium.com"
    },
    {
        name: "Amazon CodeWhisperer",
        description: "AI coding companion by Amazon",
        category: "Coding & Design",
        url: "https://aws.amazon.com/codewhisperer"
    },
    {
        name: "Sourcegraph Cody",
        description: "AI coding assistant with codebase context",
        category: "Coding & Design",
        url: "https://sourcegraph.com/cody"
    },
    {
        name: "Mintlify",
        description: "AI documentation generator for code",
        category: "Coding & Design",
        url: "https://mintlify.com"
    },
    {
        name: "Whimsical AI",
        description: "AI-powered diagramming and wireframing",
        category: "Coding & Design",
        url: "https://whimsical.com"
    },

    // Productivity Tools
    {
        name: "Notion AI",
        description: "AI writing and productivity features in Notion",
        category: "Productivity",
        url: "https://notion.so"
    },
    {
        name: "Zapier",
        description: "AI-powered automation between apps and services",
        category: "Productivity",
        url: "https://zapier.com"
    },
    {
        name: "Otter.ai",
        description: "AI meeting transcription and note-taking",
        category: "Productivity",
        url: "https://otter.ai"
    },
    {
        name: "Calendly",
        description: "AI-powered scheduling and calendar management",
        category: "Productivity",
        url: "https://calendly.com"
    },
    {
        name: "Reclaim.ai",
        description: "AI calendar assistant for time management",
        category: "Productivity",
        url: "https://reclaim.ai"
    },
    {
        name: "Motion",
        description: "AI-powered project management and scheduling",
        category: "Productivity",
        url: "https://usemotion.com"
    },
    {
        name: "Clockify",
        description: "Time tracking with AI-powered insights",
        category: "Productivity",
        url: "https://clockify.me"
    },
    {
        name: "Todoist",
        description: "Task management with AI assistance",
        category: "Productivity",
        url: "https://todoist.com"
    },
    {
        name: "Any.do",
        description: "AI-powered task and project management",
        category: "Productivity",
        url: "https://any.do"
    },
    {
        name: "Superhuman",
        description: "AI-enhanced email client for productivity",
        category: "Productivity",
        url: "https://superhuman.com"
    },
    {
        name: "SaneBox",
        description: "AI email management and filtering",
        category: "Productivity",
        url: "https://sanebox.com"
    },
    {
        name: "Boomerang",
        description: "AI email scheduling and follow-up",
        category: "Productivity",
        url: "https://boomeranggmail.com"
    },
    {
        name: "Mixmax",
        description: "AI-powered email productivity suite",
        category: "Productivity",
        url: "https://mixmax.com"
    },
    {
        name: "Grammarly Business",
        description: "AI writing assistant for teams",
        category: "Productivity",
        url: "https://grammarly.com/business"
    },
    {
        name: "Loom",
        description: "AI-powered video messaging and screen recording",
        category: "Productivity",
        url: "https://loom.com"
    },
    {
        name: "Fireflies.ai",
        description: "AI meeting assistant and note-taker",
        category: "Productivity",
        url: "https://fireflies.ai"
    },
    {
        name: "Grain",
        description: "AI meeting insights and conversation analytics",
        category: "Productivity",
        url: "https://grain.co"
    },
    {
        name: "Krisp",
        description: "AI noise cancellation for meetings",
        category: "Productivity",
        url: "https://krisp.ai"
    },
    {
        name: "Zoom AI Companion",
        description: "AI assistant integrated into Zoom meetings",
        category: "Productivity",
        url: "https://zoom.us"
    },
    {
        name: "Microsoft Copilot",
        description: "AI assistant for Microsoft 365 apps",
        category: "Productivity",
        url: "https://copilot.microsoft.com"
    },
    {
        name: "Google Workspace AI",
        description: "AI features across Google Workspace apps",
        category: "Productivity",
        url: "https://workspace.google.com"
    },
    {
        name: "Slack AI",
        description: "AI-powered features in Slack workspace",
        category: "Productivity",
        url: "https://slack.com"
    },
    {
        name: "Monday.com AI",
        description: "AI project management and workflow automation",
        category: "Productivity",
        url: "https://monday.com"
    },
    {
        name: "Asana Intelligence",
        description: "AI-powered project insights and automation",
        category: "Productivity",
        url: "https://asana.com"
    },
    {
        name: "Trello AI",
        description: "AI features for Trello boards and workflows",
        category: "Productivity",
        url: "https://trello.com"
    }
];

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = aiToolsData;
}