/* Pages deploy retry (2026-11-06): re-trigger GitHub Pages build — run #406 failed on GitHub side (duplicate github-pages artifact). No functional change. */

const PRODUCTS = [
 {slug:'capcut',accessTag:'1–2 Devices',deviceAccess:'2 devices access',logo:'assets/images/capcut.svg',name:'CapCut Pro',category:'Video & Editing',icon:'fa-video',price:'Rs. 399',description:'A powerful video editing tool for creating professional-looking videos quickly and easily.',plans:[
  {name:'1 Month',price:'Rs. 399',details:'Choose device access'}
 ],features:['Advanced video editing','Premium effects and filters','Pro transitions','Creative templates','Cloud storage','Text, audio and visual editing'],detailedDescription:'CapCut Pro gives creators access to advanced video editing features for making social media videos, reels, YouTube content, promotional videos, and more. It is designed for beginners and regular content creators who want more editing options without a complicated workflow.',benefits:['Create polished videos faster','Make content for social media and YouTube','Use advanced editing tools and effects','Improve the overall look of your videos'],bestFor:'Content creators, students, social media users, and video editors',stock:'Available'},
 {slug:'gemini',accessTag:'Invite / Redeem Link',accessLabel:'Access Method',accessDetails:'Invite or redeem link, depending on plan',logo:'assets/images/gemini.svg',name:'Gemini',category:'AI Tools',icon:'fa-robot',price:'Rs. 250',description:'Google AI Pro access through an invite or a redeem link, depending on the selected plan.',plans:[{name:'1 Month',price:'Rs. 250',outOfStock:true,details:'Invite Plan'},{name:'2 Months',price:'Rs. 400',outOfStock:true,details:'Invite Plan'},{name:'6 Months',price:'Rs. 650',outOfStock:true,details:'Redeem Link • Full Account'}],features:['Gemini app with advanced AI access','Gemini in Gmail, Docs, Vids, and more','Google AI Studio','Google Flow','Google Antigravity with higher limits','Google Colab','Google storage as included with the invite plan','AI credits for supported products'],detailedDescription:'Google AI Pro brings expanded access to Google AI products and features, including the Gemini app, Gemini in Gmail and Docs, Google AI Studio, Flow, Antigravity, and Google Colab. Two access types are available. The 1 Month and 2 Months plans are invite plans \u2014 AR SERVICES sends an invite to your own Google account. The 6 Months plan is a full account delivered through an easy redeem link, with no credit card required. It includes Gemini 3.1 Pro, 3.5 Flash and 3.6 Flash, Gemini Omni 1.1 Flash, Google Antigravity, Nano Banana 2, 400 GB storage across Google Drive, Photos and Gmail, and 250 Google Flow points. You can invite up to 5 member accounts, and the redeem link must be used within 6 hours of delivery.',benefits:['Expanded access to Gemini and Google AI features','Use Gemini across supported Google apps','Access creative and development tools such as Flow, AI Studio, Antigravity, and Colab','Receive the storage and AI credits provided by the invite plan'],bestFor:'Students, researchers, creators, developers, and users who work across Google services',stock:'Out of Stock'},
 {slug:'canva',accessTag:'Team Invite',payAfterAccess:true,accessLabel:'Access Method',accessDetails:'Team Invite',logo:'assets/images/canva.svg',name:'Canva Edu',category:'Design & Creative',icon:'fa-palette',price:'Rs. 149',description:'Canva Education combines Canva\'s visual design tools with education-focused features for teaching, learning, and classroom content.',plans:[{name:'1 Month',price:'Rs. 149',details:'Canva Education team invite'},{name:'3 Months',price:'Rs. 250',details:'Canva Education team invite'}],features:['Most Canva premium features included','Premium photos, graphics, and videos','Background Remover','Magic Write','Magic Resize','Education templates','LMS integrations','Assignments and classwork tools','AI-powered teaching tools'],detailedDescription:'Canva Education provides premium creative features together with tools designed for educators and students, including education templates, LMS integrations, shared work and assignments, and AI-powered teaching tools.',benefits:['Use premium creative features included with Canva Education','Create lessons and learning materials with education templates','Share work and manage assignments in education-focused workflows','Use Canva AI tools for supported teaching and classroom tasks'],bestFor:'K-12 educators, students, schools, and education-focused creators',stock:'Available'},
 {slug:'surfshark',accessTag:'Full Account · 1 Device',accessLabel:'Access Method',accessDetails:'Full Account Access • Login verification code • 1 Device',logo:'assets/images/logo-surfshark.webp',name:'Surfshark VPN',category:'VPN & Security',icon:'fa-shield-halved',price:'Rs. 300',description:'Surfshark VPN full account access with login verification support for a single device.',plans:[
  {name:'1 Month',price:'Rs. 300',details:'Full account access • 1 device'},
  {name:'2 Months',price:'Rs. 499',details:'Full account access • 1 device • Discount price'}
 ],features:['Full account access','Login with provided credentials','Device login verification code','1 device access','1-month plan','2-month discounted plan'],detailedDescription:'Surfshark VPN access is provided through a full account login. After payment, customers receive the required login details and can complete device login using the required verification code. The available plans provide single-device access for 1 or 2 months.',benefits:['Full account access','Single-device access','Login verification support','Choose 1-month or 2-month access','Discounted 2-month option'],bestFor:'Users who want VPN access with full account login',stock:'In Stock (4)'},
 {slug:'netflix',accessTag:'1 Screen',accessLabel:'Access Method',accessDetails:'Screen Access • 1 Device / 1 Screen • 25-Day Warranty',logo:'assets/images/netflix.svg',name:'Netflix',category:'Entertainment',icon:'fa-film',price:'Rs. 350',description:'Netflix screen access with single-device access and a 25-day warranty.',plans:[
  {name:'1 Month',price:'Rs. 350',details:'Screen access • 1 device / 1 screen • 25-day warranty'}
 ],features:['Screen access','1 device / 1 screen','25-day warranty','Movies and TV shows','Original content','Supported high-quality video'],detailedDescription:'Netflix access is provided as screen access for a single device or screen. The offer includes a 25-day warranty from AR SERVICES and is intended for customers who want straightforward access to Netflix entertainment.',benefits:['Netflix entertainment access','Single-device / single-screen access','25-day warranty','Simple activation and support'],bestFor:'Movie lovers, TV-series fans, and regular Netflix viewers',stock:'In Stock (2)'},
 {slug:'office365',accessTag:'Org Account',accessLabel:'Access Method',accessDetails:'Organization account • Windows, macOS, Android & iOS • Limited features',logo:'assets/images/office365.svg',name:'MS Office 365 Plus',category:'Productivity',icon:'fa-file-word',price:'Rs. 1000',description:'12-month Microsoft Office 365 organization account with essential Office apps across major devices.',plans:[
  {name:'12 Months',price:'Rs. 1000',details:'Annual access'}
 ],features:['12-month organization account','Word','Excel','PowerPoint','OneNote','Forms','Windows, macOS, Android & iOS','Limited organization-account features','30-day full warranty','OneDrive storage is complementary','Copilot Premium is not included'],detailedDescription:'This is an organization account that provides access to Microsoft Word, Excel, PowerPoint, OneNote, and Forms. The vendor states that the account has limited features and can be used on Windows, macOS, Android, and iOS. Login credentials are provided after payment.',benefits:['Essential Office apps for study and work','Create documents, spreadsheets, and presentations','Use the account across supported device platforms','Login credentials provided after payment'],bestFor:'Students, teachers, professionals, office users, and everyday productivity work',stock:'In Stock (20)'},
 {slug:'adobe-express',accessTag:'Own Account',logo:'assets/images/adobe-express.svg',name:'Adobe Express Premium',category:'Design & Creative',icon:'fa-wand-magic-sparkles',price:'Rs. 750',description:'A simple creative platform for making graphics, social media content, videos, and visual designs.',plans:[
  {name:'12 Months',price:'Rs. 750',details:'Annual access'}
 ],features:['Premium creative tools','Ready-made templates','Graphic design','Social media content creation','Video creation','Image editing'],detailedDescription:'Adobe Express helps users create attractive visual content without requiring advanced design skills. It can be used for social media posts, promotional graphics, videos, presentations, and other creative projects.',benefits:['Create visual content quickly','Design without advanced skills','Make social media graphics and videos','Speed up everyday creative projects'],bestFor:'Creators, marketers, students, small businesses, and social media users',stock:'In Stock (7)'},
 {slug:'ilovepdf',accessTag:'Premium Access',accessLabel:'Access Method',accessDetails:'Premium access',logo:'assets/images/ilovepdf.svg',name:'iLovePDF Premium',category:'Productivity',icon:'fa-file-pdf',price:'Rs. 600',description:'iLovePDF Premium unlocks the full PDF toolkit for converting, editing, signing, organizing, and processing documents.',plans:[{name:'12 Months',price:'Rs. 600',details:'Premium access'}],features:['Full access to all iLovePDF tools','Unlimited document processing','Web, Mobile, and Desktop access','Digital Signatures','Workflows','Ad-free experience','Priority customer support','Regional file processing','2,000 AI credits'],detailedDescription:'iLovePDF Premium is designed for advanced document work across web, mobile, and desktop. Premium includes the full PDF toolkit, unlimited document processing, digital signatures, workflows, an ad-free experience, priority support, regional file processing, and AI credits.',benefits:['Use the full set of Premium PDF tools','Process documents with unlimited Premium access','Work across Web, Mobile, and Desktop','Use digital signatures and workflows','Work without ads and receive priority support','Use the AI credits included with Premium'],bestFor:'Students, office teams, businesses, and frequent PDF users',stock:'In Stock (10)'},
 {slug:'quillbot',accessTag:'Coupon Code',accessLabel:'Access Method',accessDetails:'Coupon code • Redeem on your own account • New account required',logo:'assets/images/quillbot.svg',name:'QuillBot',category:'Education',icon:'fa-pen-nib',price:'Rs. 1200',description:'A QuillBot Premium coupon code for upgrading an eligible new account.',plans:[
  {name:'1 Month',price:'Rs. 1200',details:'Monthly access'}
 ],features:['Premium coupon code','Own account redemption','New account required','Account must not have had Premium before','12-hour coupon-code hold time','25-day subscription warranty'],detailedDescription:'QuillBot Premium helps improve, rewrite, summarize, and refine written content. This offer is provided as a coupon code that the customer redeems on their own QuillBot account. The vendor states that the account must be new and must not have had Premium before.',benefits:['Improve writing clarity','Rewrite and refine text','Summarize content','Use Premium features on your own eligible account'],bestFor:'Students, writers, bloggers, professionals, and content creators',stock:'In Stock (1)'},
 {slug:'duolingo',accessTag:'Redeem Link',accessLabel:'Access Method',accessDetails:'Own account activation • Redeem link • No card required',logo:'assets/images/duolingo.svg',name:'Super Duolingo',category:'Education',icon:'fa-language',price:'Rs. 700',description:'12-month Super Duolingo access activated on your own account through a redeem link.',plans:[
  {name:'12 Months',price:'Rs. 700',details:'Annual access'}
 ],features:['12-month Super Duolingo','Own account activation','Redeem-link delivery','No card required','2-hour hold time','No warranty after activation'],detailedDescription:'Super Duolingo provides a premium language-learning experience with interactive lessons, vocabulary practice, grammar exercises, listening and reading activities, and progress tracking. This offer is redeemed on the customer\'s own account and does not require a card.',benefits:['Interactive language-learning experience','Practice vocabulary and grammar','Build a regular learning routine','Activate on your own account'],bestFor:'Students, travelers, beginners, and language learners',stock:'In Stock (4)'},
 {slug:'youtube-premium',accessTag:'Own Account',accessLabel:'Access Method',accessDetails:'Own account activation • Trial-eligible account required • Supported devices',logo:'assets/images/youtube-premium.svg',name:'YouTube Premium',category:'Entertainment',icon:'fa-youtube',price:'Rs. 1500',description:'A premium YouTube plan activated on your own eligible account for an enhanced viewing and listening experience.',plans:[
  {name:'3 Months',price:'Rs. 1500',details:'Three-month access'}
 ],features:['3-month Premium plan','Own account activation','Trial eligibility required','Payment method required for activation','4-hour link hold time','1-month warranty','Supported-device access'],detailedDescription:'YouTube Premium provides a more convenient YouTube experience for viewing entertainment, educational videos, music, tutorials, and creator content. This offer requires an account that is eligible for the available free-trial offer and is activated on the buyer\'s own account.',benefits:['Enhanced YouTube viewing experience','Ad-free viewing where Premium applies','Use your own eligible account','Suitable for learning, entertainment, music, and creator content'],bestFor:'YouTube viewers, students, learners, music listeners, and regular content viewers',stock:'In Stock (2)'}
];

const PRODUCT_SECTIONS={};
Object.assign(PRODUCT_SECTIONS,{
capcut:{steps:["Select the 1 Month plan","Choose 1 Device or 2 Devices","Confirm your selected plan and device option on WhatsApp","Receive the confirmed CapCut access"]},
gemini:{steps:["Select the 1- or 2-month invite plan, or a 6-month redeem-link plan","Check the activation method included with your plan","Continue the order through WhatsApp with the required Google account details","Receive the confirmed invite or redemption instructions"]},
canva:{steps:["Select the Canva Education duration","Provide the account details needed for the team invitation","Continue the order through WhatsApp","Accept the Canva Education team invitation and start using it"]},
surfshark:{steps:["Choose 1 Month or 2 Months","Continue the order through WhatsApp","Receive the full-account login details","Complete the verification step and sign in on your selected device"]},
netflix:{steps:["Select the 1 Month screen-access offer","Continue the order through WhatsApp","Receive the confirmed screen-access details","Start using Netflix on the included screen"]},
office365:{steps:["Select the 12 Months organization-account plan","Continue the order through WhatsApp","Receive the login credentials after payment","Sign in on a supported device and use the included Office apps"]},
"adobe-express":{steps:["Select the 12 Months plan","Provide the Adobe account for activation","Continue the order through WhatsApp","Complete activation on your own Adobe account"]},
ilovepdf:{steps:["Select the 12 Months Premium plan","Continue the order through WhatsApp","Receive the confirmed Premium access details","Sign in and start using the Premium PDF tools"]},
quillbot:{steps:["Confirm that your account is eligible for the offer","Select the 1 Month Premium plan","Receive the Premium coupon code","Redeem the code on your own QuillBot account"]},
duolingo:{steps:["Select the 12 Months Super Duolingo plan","Provide the account details needed for activation","Receive the redeem link","Redeem it on your own account and start learning"]},
"youtube-premium":{steps:["Confirm that your account is eligible for the available offer","Select the 3 Months Premium plan","Provide the account details needed for activation","Complete the activation steps and start using Premium"]}
});
Object.assign(PRODUCT_SECTIONS,{"youtube-premium":{description:"YouTube Premium enhances the YouTube viewing and listening experience while keeping activation tied to the customer's own eligible account.",benefits:["Use Premium viewing features on your own eligible account","Enjoy the Premium experience across supported devices","Keep the activation connected to your own account","Use the subscription for viewing, learning, music, and creator content"],features:["Premium viewing","Ad-free viewing where Premium applies","YouTube Music","Own-account activation","Supported-device access"]}});
Object.assign(PRODUCT_SECTIONS,{quillbot:{description:"QuillBot Premium is a writing-focused toolkit for rephrasing, summarizing, and refining text while keeping the writer in control.",benefits:["Improve wording without rebuilding a passage from scratch","Generate alternative phrasing for clearer writing","Reduce long material into shorter summaries","Work through Premium features on your own eligible account"],features:["Paraphrasing","Rewriting","Summarization","Writing refinement","Own-account redemption"]},duolingo:{description:"Super Duolingo supports consistent language practice through interactive lessons, vocabulary work, grammar activities, and comprehension exercises.",benefits:["Build a regular language-learning routine","Strengthen vocabulary through repeated practice","Work on grammar in guided lessons","Develop listening and reading skills over time"],features:["Interactive lessons","Vocabulary practice","Grammar practice","Listening activities","Reading activities","Progress tracking"]}});
Object.assign(PRODUCT_SECTIONS,{ilovepdf:{description:"iLovePDF Premium is an advanced PDF workspace for converting, editing, signing, organizing, and processing documents across devices.",benefits:["Handle demanding PDF workloads without standard processing limits","Switch between web, mobile, and desktop workflows","Use signing and workflow tools for repeat document tasks","Work without ads and with priority support"],features:["PDF conversion","OCR","Digital signatures","PDF editing","Workflows","Document organization","AI tools"]}});
Object.assign(PRODUCT_SECTIONS,{"adobe-express":{description:"Adobe Express Premium is a lightweight creative workspace for social posts, graphics, short videos, and visual communication.",benefits:["Move from an idea to a finished visual faster","Reuse templates for repeatable content production","Combine graphics, images, and video in one workflow","Activate the service on your own Adobe account"],features:["Premium templates","Graphic design","Social content creation","Video creation","Image editing","Creative assets"]}});
Object.assign(PRODUCT_SECTIONS,{office365:{description:"Microsoft Office 365 organization access brings core Office applications together for documents, spreadsheets, presentations, notes, and forms.",benefits:["Handle everyday school and office documents in familiar Office apps","Move between supported desktop and mobile platforms","Keep common productivity tasks in one account","Use the listed apps for study and routine work"],features:["Word","Excel","PowerPoint","OneNote","Forms","Windows","macOS","Android","iOS"]}});
Object.assign(PRODUCT_SECTIONS,{
 capcut:{description:"CapCut Pro is a creator-focused editor for turning raw clips, audio, text, and visual assets into finished social videos.",benefits:["Shorten the time from raw clips to a finished video","Add stronger visual pacing with transitions and effects","Build repeatable social-content workflows with templates","Keep editing controls in one creator-oriented workspace"],features:["Timeline-based video editing","Effects and filters","Transitions","Templates","Text and audio controls","Cloud storage"]},
 gemini:{description:"Google AI Pro combines advanced Gemini access with Google AI tools that support research, writing, creative work, and development.","benefits":["Work with higher-access Gemini capabilities supported by the plan","Bring AI assistance into supported Google productivity apps","Experiment with Google's creative and developer-focused AI tools","Use the storage and AI credits attached to the membership"],features:["Gemini 3 Pro model access in supported experiences","Gemini app with Pro and Veo","Gemini in Gmail, Docs and Vids","Google AI Studio","Flow","Google Antigravity","Google Colab"]},
 canva:{description:"Canva Education is a classroom-oriented visual workspace for creating, teaching, assigning, and sharing learning materials.","benefits":["Turn lesson ideas into ready-to-use visual resources","Create assignments and classroom activities in one workspace","Connect teaching work with supported LMS platforms","Use classroom-focused AI and interactive creation tools"],features:["Education templates","LMS integrations","Assignments and Classwork Hub","Canva Sheets","Canva Code","AI quiz and worksheet tools","Canva AI for teachers"]},
 surfshark:{description:"Surfshark VPN access is supplied through a full account login, with verification support for the selected single-device offer.","benefits":["Keep the account login process straightforward","Use the service on the device covered by your selected plan","Choose a shorter or longer access period","Receive login verification support when required"],features:["Full account login","Credential-based access","Login verification","Single-device access","1-month plan","2-month plan"]},
 netflix:{description:"Netflix screen access provides a simple one-screen entertainment arrangement for the listed monthly offer.","benefits":["Use the purchased screen access for entertainment viewing","Keep the access arrangement simple and device-specific","Receive the stated service warranty","Get support if an issue occurs within the applicable warranty"],features:["Films and series","Netflix originals","Supported playback quality","Single-screen access"]}
});
Object.assign(PRODUCT_SECTIONS,{
 quillbot:{included:["1-month Premium coupon code","Redemption on your own eligible account","New account requirement","25-day subscription warranty"],steps:["Confirm the account is eligible","Select the 1 Month plan","Receive the coupon code","Redeem it on your own QuillBot account"],faq:[["Can I use an account that had Premium before?","No. The supplied offer requires a new account that has not previously had Premium."],["How is the product delivered?","It is supplied as a Premium coupon code for redemption on your own account."],["What warranty is included?","The current offer includes a 25-day subscription warranty."]]},
 duolingo:{included:["12-month Super Duolingo access","Own-account activation","Redeem-link delivery","No card required for the supplied activation"],steps:["Choose the 12 Months plan","Provide the account details needed for activation","Receive the redeem link","Redeem it on your own account"],faq:[["Do I need a card?","No card is required for the supplied activation."],["Is the activation tied to my own account?","Yes. The offer is redeemed on the customer's own account."],["Is there a warranty after activation?","The supplied offer does not include a warranty after activation."]]},
 "youtube-premium":{included:["3-month Premium plan","Activation on your own eligible account","Trial eligibility requirement","Payment method required for activation","1-month AR SERVICES warranty"],steps:["Confirm account eligibility","Select the 3 Months plan","Provide the account details needed for activation","Complete the required activation and use Premium"],faq:[["What account is needed?","The supplied offer requires an account eligible for the available free-trial offer."],["Is a payment method required?","Yes. A payment method is required for the supplied activation."],["How long is the warranty?","The current offer includes a 1-month AR SERVICES warranty."]]}
});
Object.assign(PRODUCT_SECTIONS,{
 netflix:{included:["1-month Netflix screen access","1 device / 1 screen","25-day AR SERVICES warranty","Support for the purchased screen access"],steps:["Select the 1 Month offer","Confirm the order through WhatsApp","Receive the screen-access details","Use Netflix on the confirmed screen"],faq:[["How many screens are included?","The current offer is limited to one device or screen."],["What warranty is provided?","The listed warranty is 25 days."],["Is the product sold as full account ownership?","No. The current offer is screen access."]]},
 office365:{included:["12-month organization account","Word, Excel, PowerPoint, OneNote and Forms","Login credentials after payment","30-day full warranty"],steps:["Select the 12 Months plan","Place the order through WhatsApp","Receive the organization-account credentials","Sign in on a supported platform"],faq:[["What account type will I receive?","The current offer uses an organization account with limited features."],["Which apps are part of the offer?","Word, Excel, PowerPoint, OneNote and Forms are included in the listing."],["Is Copilot Premium included?","No. Copilot Premium is not included in this offer."]]},
 "adobe-express":{included:["12-month Adobe Express Premium","Activation on your own Adobe account","New or existing Adobe account accepted","No payment method required for the supplied activation"],steps:["Choose the 12 Months plan","Provide the Adobe account for activation","Confirm the order through WhatsApp","Complete activation on your own Adobe account"],faq:[["Can I use my existing Adobe account?","Yes. The supplied offer supports both new and existing Adobe accounts."],["Is a payment method required?","No payment method is required for the supplied activation."],["Can an existing Premium subscriber redeem it?","Existing Premium users may be able to redeem it subject to Adobe's subscription-extension rules."]]},
 ilovepdf:{included:["12-month iLovePDF Premium","Full Premium PDF toolkit","Web, Mobile and Desktop access","2,000 AI credits"],steps:["Choose the 12 Months plan","Confirm the order through WhatsApp","Receive the Premium access details","Start using the Premium PDF tools"],faq:[["What does Premium add?","The current Premium listing includes full tool access, unlimited processing, cross-platform access, digital signatures, workflows, ad-free use, priority support, regional processing and AI credits."],["Can I work across devices?","Yes. Premium is listed for Web, Mobile and Desktop."],["How many AI credits are included?","The current Premium listing shows 2,000 AI credits."]]}
});
Object.assign(PRODUCT_SECTIONS,{
 capcut:{included:["Selected CapCut 1 Month plan","Confirmed device access for the chosen plan","Access details after order confirmation","AR SERVICES support"],steps:["Select the 1 Month plan","Select 1 Device or 2 Devices access","Confirm the order on WhatsApp","Receive the confirmed access"] ,faq:[["Which CapCut plan has device choices?","The 1 Month plan has the 1 Device and 2 Devices choices shown on the page."],["What happens after I order?","Your selected plan and device option are confirmed through WhatsApp before access is delivered."]]},
 gemini:{included:["1- or 2-month invite plan, or a 6-month redeem-link plan","Invite for 1 or 2 months; redeem link for 6 months","Activation instructions for your selected plan","AR SERVICES support"],steps:["Select the 1-, 2-, or 6-month plan","Check the activation method included with your plan","Send the required order details on WhatsApp","Receive the confirmed Google account access"],faq:[["What access options are available?","The 1- and 2-month plans use an invite. The 6-month plan uses a redeem link."],["What is the membership duration?","The listing includes 1 month, 2 months and 6 months."]]},
 canva:{included:["Selected Canva Education duration","Canva Education team invitation","Access through the AR SERVICES education team","Team-based access rather than a standalone single-member invite"],steps:["Select the duration","Provide the account details needed for the invitation","Confirm the order through WhatsApp","Accept the Canva Education team invitation"],faq:[["Is this a single-user invite?","No. The current offer is a Canva Education team invitation."],["Can I request a standalone single-member invite?","No. The current delivery method is team-based."],["Who is Canva Education designed for?","Canva describes Education for K-12 educators, students, schools, and qualified institutions, subject to its eligibility rules."]]},
 surfshark:{included:["Selected 1-month or 2-month duration","Full account credentials","Login verification support","1-device access"],steps:["Choose the duration","Place the order through WhatsApp","Receive the account credentials","Complete login verification on the selected device"],faq:[["Is this a shared screen product?","No. The offer is described as full account access for one device."],["What changes between the plans?","The duration changes: 1 Month or 2 Months, with the 2-month option shown at a discounted price."],["Do I receive login details?","Yes. The supplied access uses account credentials and the required verification step."]]}
});


const PRODUCT_INFO={
 capcut:{delivery:'Delivered on WhatsApp after payment confirmation',warranty:'25-day replacement warranty'},
 gemini:{delivery:'Activation instructions on WhatsApp after payment confirmation',warranty:'No warranty after activation'},
 canva:{delivery:'Team invitation sent on WhatsApp after payment confirmation',warranty:'1 Month plan: 30-day full replacement warranty; 3 Months plan: 3-month full replacement warranty'},
 surfshark:{delivery:'Account login details sent on WhatsApp after payment confirmation',warranty:'30-day full replacement warranty'},
 netflix:{delivery:'Screen access details sent on WhatsApp after payment confirmation',warranty:'25-day AR SERVICES warranty'},
 office365:{delivery:'Login credentials sent on WhatsApp after payment confirmation',warranty:'30-day full warranty'},
 'adobe-express':{delivery:'Activation on your Adobe account after payment confirmation on WhatsApp',warranty:'Warranty terms confirmed on WhatsApp before payment'},
 ilovepdf:{delivery:'Premium access details sent on WhatsApp after payment confirmation',warranty:'Warranty terms confirmed on WhatsApp before payment'},
 quillbot:{delivery:'Coupon code sent on WhatsApp after payment confirmation (12-hour code hold time)',warranty:'25-day subscription warranty'},
 duolingo:{delivery:'Redeem link sent on WhatsApp after payment confirmation (2-hour hold time)',warranty:'No warranty after activation'},
 'youtube-premium':{delivery:'Activation on your own account after payment confirmation on WhatsApp (4-hour link hold time)',warranty:'1-month AR SERVICES warranty'}
};
const PRODUCT_ACCESS_LINE={
 gemini:'Invite or redeem link, depending on the selected plan',
 canva:'Canva Education team invitation — not a standalone Canva Pro account',
 surfshark:'Full login, 1 device only',
 netflix:'1 screen only — not full account ownership',
 office365:'Organization account • Windows, macOS, Android & iOS • Limited features',
 ilovepdf:'Premium access',
 quillbot:'Coupon code • Redeem on your own account • New account required',
 duolingo:'Own account activation • Redeem link • No card required',
 'youtube-premium':'Own account activation • Trial-eligible account required • Supported devices'
};
const PRODUCT_GUIDES={
 capcut:[['blog-capcut-pro-price-pakistan.html','CapCut Pro Price & Plans Guide'],['blog-capcut-pro-vs-free.html','CapCut Pro vs Free']],
 gemini:[['blog-gemini-ai-pro-price-pakistan.html','Google AI Pro: Invite vs Redeem'],['blog-chatgpt-vs-gemini.html','ChatGPT vs Gemini']],
 canva:[['blog-canva-price-pakistan.html','Canva Price in Pakistan'],['blog-canva-edu-vs-canva-pro.html','Canva Edu vs Canva Pro']],
 surfshark:[['blog-surfshark-vpn-price-pakistan.html','Surfshark One-Device Plans'],['blog-surfshark-vpn-in-pakistan.html','Surfshark in Pakistan Guide']],
 netflix:[['blog-netflix-price-pakistan.html','Netflix Price in Pakistan'],['blog-netflix-plans-pakistan.html','Netflix Plans & Screens']],
 office365:[['blog-microsoft-office-365-price-pakistan.html','Office 365 Price Guide']],
 'adobe-express':[['blog-adobe-express-price-pakistan.html','Adobe Express Price Guide']],
 ilovepdf:[['blog-ilovepdf-premium-price-pakistan.html','iLovePDF Premium Guide']],
 quillbot:[['blog-quillbot-premium-price-pakistan.html','QuillBot Premium Guide']],
 duolingo:[['blog-super-duolingo-price-pakistan.html','Super Duolingo Guide']],
 'youtube-premium':[['blog-youtube-premium-price-pakistan.html','YouTube Premium Guide']],
 figma:[['blog-figma-price-pakistan.html','Figma Price Guide']],
 framer:[['blog-framer-price-pakistan.html','Framer Price Guide']],
 nordvpn:[['blog-nordvpn-price-pakistan.html','NordVPN Price Guide'],['blog-what-is-a-vpn.html','What Is a VPN?']],
 lovable:[['blog-lovable-ai-price-pakistan.html','Lovable AI Price Guide']],
 'apple-music':[['blog-apple-music-price-pakistan.html','Apple Music Price Guide']],
 notion:[['blog-notion-price-pakistan.html','Notion Price Guide']],
 coursera:[['blog-coursera-price-pakistan.html','Coursera Price Guide']],
 udemy:[['blog-udemy-price-pakistan.html','Udemy Price Guide']],
 linkedin:[['blog-linkedin-premium-price-pakistan.html','LinkedIn Premium Guide']]
};
function productInfoRows(p,noPayment){
 const info=PRODUCT_INFO[p.slug]||{delivery:'Delivered on WhatsApp after order confirmation',warranty:'Warranty terms confirmed on WhatsApp before payment'};
 const row=(label,value)=>`<div class="product-device-access"><span class="device-access-label">${label}</span><strong>${escapeHtml(value)}</strong></div>`;
 const payText=p.payAfterAccess?'Pay After Access — check access first, then pay via JazzCash / EasyPaisa (03179172511)':'JazzCash & EasyPaisa — 03179172511 (Ali Haider)';
 return `<div class="product-info-rows">${row('Delivery',info.delivery)}${row('Warranty',info.warranty)}${noPayment?'':row('Payment',payText)}</div>`;
}

const LOGO_FIT={
 capcut:{size:'84px'},gemini:{size:'39px'},canva:{size:'48px'},surfshark:{size:'48px'},
 netflix:{size:'48px'},office365:{size:'46px'},'adobe-express':{size:'48px'},ilovepdf:{size:'48px'},
 quillbot:{size:'46px'},duolingo:{size:'48px'},'youtube-premium':{size:'48px'}
};
function logoStyle(p){const fit=LOGO_FIT[p.slug]||{size:'48px'};return `--logo-size:${fit.size}`;}

const WA_NUMBER='923179172511';

function productBySlug(slug){return PRODUCTS.find(p=>p.slug===slug)}
function money(p){return p.price}
function productCard(p){
 return `<div class="col-12 col-md-6 col-lg-4 product-item" data-category="${p.category}" data-name="${p.name.toLowerCase()}">
   <div class="glass-card product-card d-flex flex-column">
    <div class="product-icon-wrap"><div class="product-icon" style="${logoStyle(p)}"><img src="${p.logo}" alt="${p.name} logo" loading="lazy"><i class="fa-solid ${p.icon}" aria-hidden="true"></i></div></div>
    <div class="small-label">${p.category}</div>
    <h3 class="fw-bold mt-2">${p.name}</h3>
    <p class="text-silver">${p.description}</p>
    <div class="price text-gradient mt-auto">${money(p)}</div>
    <p class="text-silver mb-3">${p.plans.length} plan${p.plans.length>1?'s':''} • ${p.stock}</p>
    <a class="btn btn-gradient w-100" href="product-${p.slug}.html">View Details</a>
   </div>
 </div>`
}
function productCardDG(p){
 return `<div class="col-12 col-md-6 col-lg-4 product-item" data-category="${p.category}" data-name="${p.name.toLowerCase()}">
   <article class="dg-card">
    <div class="dg-card-img-wrap"><img src="assets/images/${p.slug}.svg?v=20261227apple1" alt="${escapeHtml(p.name)}" loading="lazy" decoding="async" width="800" height="800" onerror="this.onerror=null;this.src=('${p.slug}'==='muse'?'${p.logo}':'assets/images/${p.slug}.png')"></div>
    <div class="dg-card-body">
     <div class="dg-card-meta"><span class="dg-cat-label">${escapeHtml(p.category.toUpperCase())}</span>${p.payAfterAccess?'<span class="ar-pill-pay-after">Pay After Access</span>':''}</div>
     <h3 class="dg-card-title">${escapeHtml(p.name)}</h3>
     ${p.accessTag?`<p class="ar-card-access-chip">${escapeHtml(p.accessTag)}</p>`:''}
     <hr class="dg-card-divider">
     <div class="dg-price-row"><span class="dg-price">${money(p)}</span></div>
     <div class="dg-card-actions"><a class="dg-btn dg-btn-black" href="product-${p.slug}.html">View Details</a></div>
    </div>
   </article>
  </div>`
}
const SR_USD_RATE=277; /* Rs per USD — card par (~$...) ke liye */
const SR_POPULAR={capcut:true}; /* POPULAR tag sirf CapCut par — verified demand. */
function srPlanDays(name){const m=/(\d+)\s*month/i.exec(name||'');return m?parseInt(m[1],10)*30:0}
function srUsd(priceText){const n=parseInt(String(priceText||'').replace(/[^0-9]/g,''),10)||0;return n?('(~$'+(n/SR_USD_RATE).toFixed(2)+')'):''}
function productCardSR(p){
 const plans=p.plans||[];
 const soldOut=plans.length>0&&plans.every(pl=>pl.outOfStock);
 const first=plans[0]||{name:'',price:p.price};
 const days=srPlanDays(first.name);
 const pills=plans.map((pl,i)=>`<button type="button" class="sr-plan${i===0?' is-active':''}" data-plan="${i}" data-name="${escapeHtml(pl.name)}" data-price="${escapeHtml(pl.price)}">${escapeHtml(pl.name)}</button>`).join('');
 const payBadge=p.payAfterAccess&&!soldOut?'<span class="ar-pill-pay-after">Pay After Access</span>':'';
 const accessChip=p.accessTag?`<span class="ar-card-access-chip">${escapeHtml(p.accessTag)}</span>`:'';
 return `<div class="col-12 col-md-6 col-lg-4 product-item" data-category="${p.category}" data-name="${p.name.toLowerCase()}">
   <article class="sr-card ar-apple-card${soldOut?' is-soldout':''}" data-slug="${p.slug}" tabindex="0" role="link" aria-label="${escapeHtml(p.name)} — View Details">
    <div class="sr-media"><img src="assets/images/${p.slug}.svg?v=20261227apple1" alt="${escapeHtml(p.name)}" loading="lazy" decoding="async" width="800" height="800" onerror="this.onerror=null;this.src=('${p.slug}'==='muse'?'${p.logo}':'assets/images/${p.slug}.png')">${days?`<span class="sr-pill sr-days">${days}D</span>`:''}${payBadge}</div>
    <div class="sr-body">
     <div class="ar-card-top-row"><span class="sr-stock${soldOut?' is-out':''}">● ${soldOut?'Out of Stock':'In Stock'}</span>${SR_POPULAR[p.slug]&&!soldOut?'<span class="sr-popular">Popular</span>':''}</div>
     <div class="sr-name-row"><h3 class="sr-name">${escapeHtml(p.name)}</h3></div>
     ${accessChip}
     <div class="sr-plans">${soldOut?'Temporarily unavailable':pills}</div>
     <div class="sr-foot">
      <div class="sr-price"><strong class="sr-price-now">${escapeHtml(first.price)}</strong> <span class="sr-price-usd">${srUsd(first.price)}</span></div>
      <div class="sr-actions"${soldOut?' hidden style="display:none"':''}><button type="button" class="sr-cart" aria-label="Add to Cart"><i class="fa-solid fa-cart-shopping" aria-hidden="true"></i></button><button type="button" class="sr-buy">Buy</button></div>
     </div>
    </div>
   </article>
  </div>`
}
function initSrCards(){
 document.addEventListener('click',e=>{
  const planBtn=e.target.closest('.sr-plan');
  if(planBtn){
   const card=planBtn.closest('.sr-card'); if(!card)return;
   card.querySelectorAll('.sr-plan').forEach(b=>b.classList.remove('is-active'));
   planBtn.classList.add('is-active');
   const now=card.querySelector('.sr-price-now'),usd=card.querySelector('.sr-price-usd'),daysEl=card.querySelector('.sr-days');
   if(now)now.textContent=planBtn.dataset.price;
   if(usd)usd.textContent=srUsd(planBtn.dataset.price);
   const d=srPlanDays(planBtn.dataset.name);
   if(daysEl)daysEl.textContent=d?(d+'D'):'';
   return;
  }
  const card=e.target.closest('.sr-card');
  if(card&&!e.target.closest('.sr-cart,.sr-buy'))window.location.href='product-'+card.dataset.slug+'.html';
 });
 document.addEventListener('keydown',e=>{
  if(e.key!=='Enter')return;
  const card=e.target.closest?e.target.closest('.sr-card'):null;
  if(card&&!e.target.closest('.sr-plan,.sr-cart,.sr-buy'))window.location.href='product-'+card.dataset.slug+'.html';
 });
}
function renderProductGrid(targetId,limit=99,cardFn=productCard){
 const el=document.getElementById(targetId); if(!el)return;
 el.innerHTML=PRODUCTS.slice(0,limit).map(cardFn).join('');
}


function escapeHtml(s){return String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[m]))}

function initStoreFilters(){
 const grid=document.getElementById('storeGrid'), search=document.getElementById('toolSearch');
 if(!grid)return;
 const buttons=[...document.querySelectorAll('.filter-btn')];
 let category='All';
 const requested=new URLSearchParams(location.search).get('category');
 const aliases={AI:'AI Tools',Design:'Design & Creative',Video:'Video & Editing',VPN:'VPN & Security'};
 const initial=buttons.find(b=>requested && (b.dataset.category===requested || b.dataset.category===aliases[requested]));
 if(initial){category=initial.dataset.category;buttons.forEach(b=>b.classList.toggle('active',b===initial));}
 function apply(){
  const q=(search?.value||'').toLowerCase().trim();
  let shown=0;
  grid.querySelectorAll('.product-item').forEach(card=>{
   const okCat=category==='All'||card.dataset.category===category;
   const okSearch=!q||card.dataset.name.includes(q);
   card.style.display=okCat&&okSearch?'':'none'; if(okCat&&okSearch)shown++;
  });
  const empty=document.getElementById('emptyState'); if(empty)empty.style.display=shown?'none':'block';
 }
 buttons.forEach(b=>b.addEventListener('click',()=>{buttons.forEach(x=>x.classList.remove('active'));b.classList.add('active');category=b.dataset.category;apply()}));
 search?.addEventListener('input',apply);
 apply();
}
const SIMPLE_PURCHASE_CARD={capcut:true,gemini:true,canva:true,surfshark:true,netflix:true,office365:true,'adobe-express':true,ilovepdf:true,quillbot:true,duolingo:true,'youtube-premium':true}; /* 2026-10-24: DG/SR simple purchase panel — SAB tools par (owner hukum 22:18). CapCut ka device selector card mein rehta hai; Details mein CapCut ki access row nahi hoti. */
/* 2026-10-24: EK HI order form (owner hukum) — Buy Now / sticky button ab cart checkout modal kholta hai (wahi form jo cards se khulta hai). */
function buyNowCheckout(){
 var root=document.getElementById('productPage');
 var cart=window.ARCart;
 if(!cart||!cart.currentProductSelection||!cart.add||!cart.openCheckout)return;
 var sel=cart.currentProductSelection(root);
 if(!sel)return;
 if(cart.openSaleCheckout&&cart.openSaleCheckout(sel))return;
 cart.add(sel);
 cart.openCheckout();
}
 function renderProductPage(){
 const root=document.getElementById('productPage'); if(!root)return;
 const slug=root.dataset.slug,p=productBySlug(slug);
 if(!p){root.innerHTML='<div class="container py-5"><div class="alert alert-danger">Product not found.</div></div>';return}
 const featuredPlan=p.plans[0]||{name:'',price:p.price,details:''};
 const simpleCard=SIMPLE_PURCHASE_CARD[slug]===true;
 const soldOut=p.plans.length>0&&p.plans.every(pl=>pl.outOfStock);
 const info=PRODUCT_INFO[p.slug]||{delivery:'Delivered on WhatsApp after order confirmation',warranty:'Warranty terms confirmed on WhatsApp before payment'};
 const guides=PRODUCT_GUIDES[p.slug]||[];
 const guidesHtml=guides.length?`<div class="ar-product-guides"><span class="ar-kicker-sm">Helpful Guides</span><div class="ar-guides-row">${guides.map(g=>`<a href="${g[0]}" class="ar-guide-link">${escapeHtml(g[1])} <span aria-hidden="true">↗</span></a>`).join('')}</div></div>`:'';
 const accessText=p.slug==='capcut'?'Select 1 or 2 devices above':(p.accessDetails||'Confirmed on WhatsApp before payment');
 const paymentSummary=p.payAfterAccess?'Pay After Access — check Canva first, then pay via JazzCash / EasyPaisa':'JazzCash / EasyPaisa (03179172511 — Ali Haider) after confirming on WhatsApp';
 root.innerHTML=`
 <section class="product-page ar-apple-pdp">
  <div class="container">
   <div class="product-breadcrumb mb-4"><a href="index.html">Home</a><span>/</span><a href="tools.html">Tools</a><span>/</span><span>${escapeHtml(p.name)}</span></div>
   <div class="row g-4 g-lg-5 align-items-start">
    <div class="col-lg-5"><div class="glass-card product-main-visual ar-pdp-visual text-center">
      <div class="product-main-img"><img src="assets/images/${p.slug}.svg?v=20261227apple1" alt="${escapeHtml(p.name)}" loading="lazy" decoding="async" width="800" height="800" onerror="this.onerror=null;this.src=('${p.slug}'==='muse'?'${p.logo}':'assets/images/${p.slug}.png')"></div>
      <div class="ar-pdp-meta-tags"><span class="small-label">${escapeHtml(p.category)}</span>${p.payAfterAccess&&!soldOut?'<span class="ar-pill-pay-after">Pay After Access</span>':''}</div>
      <h1 class="h2 fw-bold mt-2">${escapeHtml(p.name)}</h1>
      <p class="text-silver mb-0">${escapeHtml(p.description)}</p>
    </div></div>
    <div class="col-lg-7"><div class="${simpleCard?'product-purchase-card simple':'product-purchase-card'} ar-pdp-config">
      <div class="ar-pdp-head-row"><span class="small-label">Configure Plan</span>${p.accessTag?`<span class="ar-card-access-chip">${escapeHtml(p.accessTag)}</span>`:''}</div>
      <h2 class="h3 fw-bold mt-2 mb-3">${escapeHtml(p.name)}</h2>
      <div class="product-plan-selector">${p.plans.map((pl,i)=>pl.outOfStock?`<button type="button" class="product-plan-option" data-plan-index="${i}" disabled style="opacity:.55;cursor:not-allowed"><strong>${escapeHtml(pl.name)}</strong><span style="color:#b42318;font-weight:700">Out of Stock</span></button>`:`<button type="button" class="product-plan-option ${i===0?'active':''}" data-plan-index="${i}"><strong>${escapeHtml(pl.name)}</strong></button>`).join('')}</div>
      ${simpleCard?'':`<div class="product-selected-detail mt-3"><span>${escapeHtml(featuredPlan.details||'Plan selected')}</span></div>`}
      ${p.slug==='capcut'?`
      <div id="capcutDeviceOptions" class="product-device-options" style="display:none">
       <span class="device-access-label">Device Access</span>
       <div class="device-option-row">
        <button type="button" class="device-option active" data-devices="1" data-price="Rs. 399"><strong>1 Device</strong><span>Rs. 399</span></button>
        <button type="button" class="device-option" data-devices="2" data-price="Rs. 699"><strong>2 Devices</strong><span>Rs. 699</span></button>
       </div>
      </div>
      <div id="capcutFixedDevice" class="product-device-access"><span class="device-access-label">Device Access</span><strong>2 Devices</strong></div>`:''}
      <div class="ar-pdp-clarity" aria-label="Plan summary">
        <div class="ar-clarity-row"><span>Access</span><strong>${escapeHtml(accessText)}</strong></div>
        <div class="ar-clarity-row"><span>Payment</span><strong>${escapeHtml(paymentSummary)}</strong></div>
        <div class="ar-clarity-row"><span>Warranty</span><strong>${escapeHtml(info.warranty)}</strong></div>
      </div>
      ${!soldOut?`<details class="product-payments ar-pdp-pay-details"><summary><span>Payment Details · JazzCash / EasyPaisa</span></summary><div class="product-payments-body"><div class="pay-method"><div><strong>JazzCash / EasyPaisa</strong><span>Ali Haider — 03179172511</span></div><button type="button" class="pay-copy-btn" data-copy="03179172511">Copy</button></div><p class="pay-note">${p.payAfterAccess?'Is tool par pehle access milega. Check karne ke baad payment kar ke screenshot WhatsApp par bhej dein.':'Order confirm hone ke baad payment kar ke screenshot WhatsApp par bhej dein.'}</p></div></details>`:''}
      ${soldOut?`<p class="ar-qty-save" role="status">Out of Stock. All ${escapeHtml(p.name)} plans are temporarily unavailable.</p>`:simpleCard?`<div class="product-total-box mt-3"><span>TOTAL PRICE</span><div class="product-total-price-wrap"><strong id="productTotalPrice">${escapeHtml(featuredPlan.price)}</strong></div></div>`:`<div class="product-total-box mt-3"><span>Total Amount</span><strong id="productTotalPrice">${escapeHtml(featuredPlan.price)}</strong></div>`}
      ${soldOut?'':simpleCard?`<div class="product-buy-row"><button id="productOrderBtn" type="button" class="btn product-buy-now">Buy Now <i class="fa-solid fa-arrow-right ms-2"></i></button></div>`:`<button id="productOrderBtn" type="button" class="btn btn-gradient w-100 py-3 mt-3">Order Now via WhatsApp <i class="fa-brands fa-whatsapp ms-2"></i></button>`}
      <p class="ar-pdp-honest-note"><strong>Honest note:</strong> Yeh official retail subscription nahi, discounted third-party access hai. Issue aane par warranty ke mutabiq 12–24 hrs mein fix ya replacement di jati hai (agar possible na ho to 5 hrs mein refund). Official number: <strong>0317-9172511</strong> (Ali Haider).</p>
    </div>
    <div class="product-trust-strip mt-3"><span>Clear Terms Upfront</span><span>150+ Buyers Community</span><span>12–24h Replacement SLA</span></div>
   </div></div>
  </div>
 </section>
 <section class="product-about-section"><div class="container">
  <div class="glass-card product-content-card product-about-master-card">
    <div class="product-section-kicker">About the Tool</div>
    <h2 class="h3 fw-bold mb-3">About ${escapeHtml(p.name)}</h2>
    <p id="productDescription" class="text-silver product-about-description"></p>
    <div class="product-about-grid mt-4">
      <div class="product-inner-card">
        <h3 class="h5 fw-bold mb-3">Benefits</h3>
        <ul id="productBenefits" class="product-included-list"></ul>
      </div>
      <div class="product-inner-card">
        <h3 class="h5 fw-bold mb-3">Key Features</h3>
        <ul id="productFeatures" class="product-included-list"></ul>
      </div>
      <div class="product-inner-card">
        <h3 class="h5 fw-bold mb-3">What's Included</h3>
        <ul id="productIncluded" class="product-included-list"></ul>
      </div>
    </div>
    <p class="text-silver mt-4 mb-0"><strong>Best For:</strong> ${escapeHtml(p.bestFor||"")}</p>
    ${guidesHtml}
  </div>
 </div></section>

 <section class="product-how-section"><div class="container">
  <div class="glass-card product-content-card">
    <div class="product-section-kicker">Simple Steps</div>
    <h2 class="h3 fw-bold mb-3">How It Works</h2>
    <p class="text-silver small mb-4">Delivery takes 10–15 minutes after confirmation (up to 1 hour if busy).</p>
    <div id="productSteps" class="product-steps"></div>
    <div class="ar-sla-strip mt-4">
      <div><span>01</span><strong>Report issue on WhatsApp</strong></div>
      <div><span>02</span><strong>Fix / replace in 12–24 hrs</strong></div>
      <div><span>03</span><strong>Refund in 5 hrs if unfixable</strong></div>
    </div>
  </div>
 </div></section>

 <section class="section-alt"><div class="container"><div class="glass-card product-content-card mx-auto" style="max-width:960px"><div class="product-section-kicker">Verified Proof</div><h2 class="h3 fw-bold mb-2">Customer Screenshots</h2><p class="text-silver mb-4">Real feedback shared by buyers — plus our private 150+ buyers-only community for post-purchase support.</p><div id="productReviews" class="product-review-placeholder"></div><a class="btn btn-outline-glass mt-3" href="reviews.html">View All Proof</a></div></div></section>
 <section><div class="container"><h2 class="section-title">Product FAQ</h2><div id="productFaq" class="accordion mx-auto" style="max-width:850px"></div></div></section>
 <section class="section-alt"><div class="container"><h2 class="section-title">More Tools</h2><div id="relatedProducts" class="row g-4 justify-content-center"></div></div></section>`;
 document.title=`${p.name} Price in Pakistan \u2013 from ${p.price} | AR SERVICES`;
 const sectionData=PRODUCT_SECTIONS[p.slug]||{};
 const sectionDescription=sectionData.description||p.detailedDescription||p.description;
 const sectionBenefits=sectionData.benefits||p.benefits||[];
 const sectionFeatures=sectionData.features||p.features||[];
 const planButtons=[...root.querySelectorAll('.product-plan-option')], total=root.querySelector('#productTotalPrice'), selected=root.querySelector('.product-selected-detail span'), order=root.querySelector('#productOrderBtn');
 const stickyOrder=document.createElement('div');
 stickyOrder.className='product-sticky-order';
 stickyOrder.innerHTML='<div class="product-sticky-inner"><div class="product-sticky-info"><span class="product-sticky-name"></span><strong class="product-sticky-price"></strong></div><button type="button" class="product-sticky-btn">Buy Now <i class="fa-solid fa-arrow-right ms-2"></i></button></div>';
 if(!soldOut)document.body.appendChild(stickyOrder);
 const stickyName=stickyOrder.querySelector('.product-sticky-name'),stickyPrice=stickyOrder.querySelector('.product-sticky-price'),stickyBtn=stickyOrder.querySelector('.product-sticky-btn');
 function updateStickyOrder(planText,price){
  if(stickyName)stickyName.textContent=p.name+(planText?' • '+planText:'');
  if(stickyPrice)stickyPrice.textContent=price||p.price;
  if(stickyBtn)stickyBtn.onclick=()=>buyNowCheckout();
 }
 function syncStickyVisibility(){
  const show=window.scrollY>420;
  stickyOrder.classList.toggle('is-visible',show);
 }
 window.addEventListener('scroll',syncStickyVisibility,{passive:true});
 syncStickyVisibility();

 const floatingWa=root.querySelector('.floating-wa')||document.querySelector('.floating-wa');
 if(soldOut&&floatingWa)floatingWa.remove();
 function updateFloatingWhatsApp(planText){
  if(!floatingWa)return;
  const productText=p.name+(planText?' — '+planText:'');
  const message='Hello AR SERVICES! I’m interested in '+productText+'. Please share the details.';
  floatingWa.href='https://wa.me/'+WA_NUMBER+'?text='+encodeURIComponent(message);
  floatingWa.title='Order '+productText;
  floatingWa.setAttribute('aria-label','Order '+productText+' on WhatsApp');
  floatingWa.dataset.product=p.slug;
  floatingWa.dataset.label='Order '+productText;
 }

 const includedEl=root.querySelector('#productIncluded'),stepsEl=root.querySelector('#productSteps'),faqEl=root.querySelector('#productFaq');
 function renderUniqueSections(pl){
  const descriptionEl=root.querySelector('#productDescription'),benefitsEl=root.querySelector('#productBenefits'),featuresEl=root.querySelector('#productFeatures');
  if(descriptionEl)descriptionEl.textContent=sectionDescription;
  if(benefitsEl)benefitsEl.innerHTML=sectionBenefits.map(x=>'<li><i class="fa-solid fa-check"></i><span>'+escapeHtml(x)+'</span></li>').join('');
  if(featuresEl)featuresEl.innerHTML=sectionFeatures.map(x=>'<li><i class="fa-solid fa-check"></i><span>'+escapeHtml(x)+'</span></li>').join('');
  const included=(sectionData.included||[]).slice();
  if(pl&&pl.name)included.unshift('Selected plan: '+pl.name);
  if(pl&&pl.details)included.push('Plan detail: '+pl.details);
  if(includedEl)includedEl.innerHTML=included.map(x=>'<li><i class="fa-solid fa-check"></i><span>'+escapeHtml(x)+'</span></li>').join('');
  const steps=sectionData.steps||['Choose your plan','Click Order Now','Continue via WhatsApp','Receive your access'];
  if(stepsEl)stepsEl.innerHTML=steps.map((x,i)=>'<div class="product-step"><span>'+String(i+1).padStart(2,'0')+'</span><strong>'+escapeHtml(x)+'</strong></div>').join('');
  const faq=sectionData.faq||[];
  if(faqEl)faqEl.innerHTML=faq.map((x,i)=>'<div class="accordion-item"><h2 class="accordion-header"><button class="accordion-button '+(i?'collapsed':'')+'" data-bs-toggle="collapse" data-bs-target="#pf'+i+'_'+p.slug+'">'+escapeHtml(x[0])+'</button></h2><div id="pf'+i+'_'+p.slug+'" class="accordion-collapse collapse '+(i?'':'show')+'"><div class="accordion-body">'+escapeHtml(x[1])+'</div></div></div>').join('');
 }
 const capcutDevices=root.querySelector('#capcutDeviceOptions'), capcutFixed=root.querySelector('#capcutFixedDevice');
 let selectedDevices=1, selectedCapcutPrice='Rs. 399';
 function selectPlan(i){
  const pl=p.plans[i]||p.plans[0];
  if(pl.outOfStock)return;
  planButtons.forEach((btn,j)=>btn.classList.toggle('active',j===i));
  if(selected)selected.textContent=pl.details||'Plan selected';
  renderUniqueSections(pl);
  if(p.slug==='capcut'){
   const isMonth=pl.name==='1 Month';
   if(capcutDevices)capcutDevices.style.display=isMonth?'block':'none';
   if(capcutFixed)capcutFixed.style.display=isMonth?'none':'flex';
   const activeDevice=isMonth&&capcutDevices?capcutDevices.querySelector('.device-option.active'):null;
   selectedDevices=isMonth?(Number(activeDevice?.dataset.devices)||1):2;
   selectedCapcutPrice=isMonth?(activeDevice?.dataset.price||'Rs. 399'):pl.price;
   if(total)total.textContent=selectedCapcutPrice;
   if(order)order.onclick=()=>buyNowCheckout();
   updateFloatingWhatsApp(`${pl.name} - ${selectedDevices} Device${selectedDevices>1?'s':''} - ${selectedCapcutPrice}`);
   updateStickyOrder(`${pl.name} - ${selectedDevices} Device${selectedDevices>1?'s':''}`,selectedCapcutPrice);
  }else{
   if(total)total.textContent=pl.price;
   if(order)order.onclick=()=>buyNowCheckout();
   updateFloatingWhatsApp(`${pl.name} - ${pl.price}`);
   updateStickyOrder(`${pl.name} - ${pl.price}`,pl.price);
  }
 }
 if(capcutDevices){
  capcutDevices.querySelectorAll('.device-option').forEach(btn=>{
   btn.addEventListener('click',()=>{
    capcutDevices.querySelectorAll('.device-option').forEach(x=>x.classList.remove('active'));
    btn.classList.add('active');
    selectedDevices=Number(btn.dataset.devices)||1;
    selectedCapcutPrice=btn.dataset.price||'Rs. 399';
    if(total)total.textContent=selectedCapcutPrice;
    const pl=p.plans[Math.max(0,planButtons.findIndex(b=>b.classList.contains('active')))]||p.plans[0];
    if(selected)selected.textContent=`${pl.name} • ${selectedDevices} Device${selectedDevices>1?'s':''}`;
    if(order)order.onclick=()=>buyNowCheckout();
    updateFloatingWhatsApp(`${pl.name} - ${selectedDevices} Device${selectedDevices>1?'s':''} - ${selectedCapcutPrice}`);
    updateStickyOrder(`${pl.name} - ${selectedDevices} Device${selectedDevices>1?'s':''}`,selectedCapcutPrice);
   });
  });
 }
 planButtons.forEach((btn,i)=>btn.addEventListener('click',()=>selectPlan(i)));if(soldOut)renderUniqueSections(null);else selectPlan(Math.max(0,p.plans.findIndex(pl=>!pl.outOfStock)));
 root.addEventListener('click',function(e){const b=e.target.closest?e.target.closest('[data-copy]'):null;if(!b)return;const t=b.getAttribute('data-copy')||'';const done=function(){b.textContent='Copied';setTimeout(function(){b.textContent='Copy'},1500)};if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(done,function(){});}else{const ta=document.createElement('textarea');ta.value=t;document.body.appendChild(ta);ta.select();try{document.execCommand('copy');done();}catch(err){}document.body.removeChild(ta);}});
 const rr=document.getElementById('relatedProducts');if(rr)rr.innerHTML=PRODUCTS.filter(x=>x.slug!==p.slug&&!x.plans.every(pl=>pl.outOfStock)).slice(0,3).map(x=>`<div class="col-md-4"><div class="glass-card product-related-card ar-related-card"><div class="product-icon-wrap"><div class="product-icon" style="${logoStyle(x)}"><img src="assets/images/${x.slug}.svg?v=20261227apple1" alt="${escapeHtml(x.name)}" loading="lazy" onerror="this.onerror=null;this.src=('${x.slug}'==='muse'?'${x.logo}':'assets/images/${x.slug}.png')"></div></div><h3 class="h6 fw-bold">${escapeHtml(x.name)}</h3><p class="text-silver small">${escapeHtml(x.price)}${x.accessTag?' · '+escapeHtml(x.accessTag):''}</p><a class="btn btn-outline-glass w-100" href="product-${x.slug}.html">View Details</a></div></div>`).join('');
 const pr=document.getElementById('productReviews');if(pr&&typeof renderCustomerReviews==='function')renderCustomerReviews('productReviews',3);
}
/* Slim Apple-clean announcement bar — SAVE10 hidden per owner decision (27 Dec 2026). */
function renderAnnouncementBar(){
 if(document.querySelector('.ar-announce'))return;
 var MESSAGES=[
  '150+ verified buyers in our private community · Personal support by Ali Haider',
  'Pay After Access available on Canva Edu · Build Your Own Bundle: 10% OFF',
  'Delivery in 10–15 min after verification · Support: Mon–Sat 9am–9pm, Sun 12pm–9pm (PKT)'
 ];
 var bar=document.createElement('div');
 bar.className='ar-announce';
 bar.innerHTML='<span class="ar-announce-text">'+MESSAGES[0]+'</span>';
 document.body.insertBefore(bar,document.body.firstChild);
 var textEl=bar.querySelector('.ar-announce-text');
 var idx=0,timer=null;
 function showNext(){
  textEl.style.opacity='0';
  setTimeout(function(){
   idx=(idx+1)%MESSAGES.length;
   textEl.innerHTML=MESSAGES[idx];
   textEl.style.opacity='1';
  },450);
 }
 function start(){if(!timer)timer=setInterval(showNext,4200);}
 function stop(){if(timer){clearInterval(timer);timer=null;}}
 start();
 bar.addEventListener('mouseenter',stop);
 bar.addEventListener('mouseleave',start);
}


function initHeroLive(){
 if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const rot=document.getElementById('heroRotator');
 if(rot){
  const words=['Possibilities.','Creativity.','Savings.','Growth.'];
  let wi=0,ci=words[0].length,deleting=true;
  const typeMs=75,delMs=35,holdMs=1900;
  function tick(){
   const word=words[wi];
   if(!deleting){
    ci++;rot.textContent=word.slice(0,ci);
    if(ci===word.length){deleting=true;setTimeout(tick,holdMs);return}
    setTimeout(tick,typeMs);
   }else{
    ci--;rot.textContent=word.slice(0,ci);
    if(ci===0){deleting=false;wi=(wi+1)%words.length;setTimeout(tick,250);return}
    setTimeout(tick,delMs);
   }
  }
  setTimeout(tick,holdMs);
 }
 const counters=[...document.querySelectorAll('[data-count]')];
 if(counters.length&&'IntersectionObserver' in window){
  const io=new IntersectionObserver(entries=>{
   entries.forEach(en=>{
    if(!en.isIntersecting)return;
    const el=en.target;io.unobserve(el);
    const target=parseInt(el.dataset.count,10)||0;
    const t0=performance.now(),dur=1200;
    (function step(t){
     const p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);
     el.textContent=Math.round(target*e);
     if(p<1)requestAnimationFrame(step);
    })(t0);
   });
  },{threshold:.4});
  counters.forEach(el=>io.observe(el));
 }
}
document.addEventListener('DOMContentLoaded',()=>{
 const run=(label,fn)=>{
  try{fn()}catch(error){console.error('[AR SERVICES] '+label+' failed:',error)}
 };
 run('Announcement bar',renderAnnouncementBar);
 run('Hero live effects',initHeroLive);
 run('AOS initialization',()=>{if(window.AOS)AOS.init({duration:600,once:true,offset:50,easing:'ease-in-out'})});
 run('Product page',renderProductPage);
 run('Home products',()=>{if(document.getElementById('homeProducts'))renderProductGrid('homeProducts',6,productCardSR)});
 run('Store products',()=>{if(document.getElementById('storeGrid')){renderProductGrid('storeGrid',99,productCardSR);initStoreFilters()}});
 run('SR cards',initSrCards);
 run('Home reviews',()=>{if(document.getElementById('homeReviews'))renderCustomerReviews('homeReviews',6)});
 run('Homepage FAQ',()=>{const toggle=document.getElementById('homeFaqToggle');if(!toggle)return;const extras=[...document.querySelectorAll('.home-faq-extra')];let expanded=false;toggle.addEventListener('click',()=>{expanded=!expanded;extras.forEach(el=>el.style.display=expanded?'block':'none');toggle.textContent=expanded?'Show Fewer Questions':'View More Questions';if(!expanded){extras.forEach(el=>el.querySelector('.accordion-collapse')?.classList.remove('show'));extras.forEach(el=>el.querySelector('.accordion-button')?.classList.add('collapsed'));}})});
 run('Reviews page',()=>{if(document.getElementById('reviewsGrid'))renderCustomerReviews('reviewsGrid',CUSTOMER_REVIEWS.length)});
 run('Navigation',()=>document.querySelectorAll('.nav-link').forEach(link=>link.addEventListener('click',()=>{const n=document.getElementById('navbarNav');if(n?.classList.contains('show')&&window.bootstrap)bootstrap.Collapse.getOrCreateInstance(n).hide()})));
});


const CUSTOMER_REVIEWS = [
 "https://lh3.googleusercontent.com/d/1horq_9c3FyDohE7WmowEHSv5dbFYW4y9",
 "https://lh3.googleusercontent.com/d/14iyJdk9aZbVwsZO64Xy_Ax_4q5TPlhIq",
 "https://lh3.googleusercontent.com/d/1mLa7bIdkC5fXqBPLCijV09wBgMhA9KoX",
 "https://lh3.googleusercontent.com/d/134vpoZXKyvxKaBSN_rp0KmUPTr0PXE39",
 "https://lh3.googleusercontent.com/d/12F8_obd3odiTZo81zZVh44x06rvkuYXF",
 "https://lh3.googleusercontent.com/d/1JA2dwhqgOQ3hs4r7O3ZNua8b2wFNpvhN",
 "https://lh3.googleusercontent.com/d/1QVFqPhaedPPicVMzELgOB0AQ-sZBM0mq"
];

function reviewCard(url,i){
 return `<div class="review-slide"><div class="review-image-card glass-card p-2"><img src="${url}" alt="Customer Review ${i+1}" loading="lazy" decoding="async"></div></div>`;
}

function renderCustomerReviews(targetId,limit=6){
 const el=document.getElementById(targetId); if(!el)return;
 const reviews=CUSTOMER_REVIEWS.slice(0,limit);
 if(!reviews.length){el.innerHTML='';return;}
 el.classList.add('reviews-carousel');
 el.innerHTML=`<div class="reviews-track">${reviews.map(reviewCard).join('')}${reviews.map((url,i)=>reviewCard(url,i+reviews.length)).join('')}</div>`;
 initReviewCarousel(el);
}

function initReviewCarousel(container){
 if(container.dataset.carouselReady==='1')return;
 const track=container.querySelector('.reviews-track');
 if(!track)return;
 container.dataset.carouselReady='1';

 let paused=false, dragging=false, last=performance.now(), offset=0;
 let startX=0, lastX=0, startY=0, moved=false, horizontal=false;
 const speed=0.035;

 function normalize(){
  const half=track.scrollWidth/2;
  if(!half)return;
  while(offset>=half)offset-=half;
  while(offset<0)offset+=half;
 }
 function render(){track.style.transform=`translate3d(-${offset}px,0,0)`}
 function tick(now){
  const delta=Math.min(50,now-last); last=now;
  if(!paused && !dragging){offset+=speed*delta;normalize();render()}
  requestAnimationFrame(tick);
 }
 function pause(){paused=true}
 function resume(){paused=false;last=performance.now()}

 function begin(x,y){
  dragging=true; paused=true; moved=false; horizontal=false;
  startX=lastX=x; startY=y; last=performance.now();
  container.classList.add('is-dragging');
 }
 function move(x,y,e){
  if(!dragging)return;
  const dx=x-lastX, totalX=x-startX, totalY=y-startY;
  if(!horizontal && Math.abs(totalX)+Math.abs(totalY)>7){
    horizontal=Math.abs(totalX)>Math.abs(totalY);
  }
  if(horizontal){
    if(e && e.cancelable)e.preventDefault();
    moved=true;
    offset-=dx;
    normalize();
    render();
  }
  lastX=x;
 }
 function end(){
  if(!dragging)return;
  dragging=false;
  container.classList.remove('is-dragging');
  resume();
 }

 container.addEventListener('pointerdown',e=>{
  if(e.pointerType==='mouse' && e.button!==0)return;
  begin(e.clientX,e.clientY);
  if(container.setPointerCapture)try{container.setPointerCapture(e.pointerId)}catch(_){}
 });
 container.addEventListener('pointermove',e=>move(e.clientX,e.clientY,e),{passive:false});
 container.addEventListener('pointerup',end);
 container.addEventListener('pointercancel',end);
 container.addEventListener('lostpointercapture',()=>{if(dragging)end()});

 container.addEventListener('touchstart',e=>{
  const t=e.touches[0]; if(t)begin(t.clientX,t.clientY);
 },{passive:true});
 container.addEventListener('touchmove',e=>{
  const t=e.touches[0]; if(t)move(t.clientX,t.clientY,e);
 },{passive:false});
 container.addEventListener('touchend',end,{passive:true});
 container.addEventListener('touchcancel',end,{passive:true});

 container.addEventListener('pointerenter',()=>{if(!dragging)pause()});
 container.addEventListener('pointerleave',()=>{if(!dragging)resume()});
 container.addEventListener('wheel',e=>{
  if(Math.abs(e.deltaY)>Math.abs(e.deltaX)){e.preventDefault();offset+=e.deltaY*.7}
  else offset+=e.deltaX;
  normalize();render();pause();
  clearTimeout(container._wheelTimer);
  container._wheelTimer=setTimeout(resume,500);
 },{passive:false});

 track.addEventListener('dragstart',e=>e.preventDefault());
 requestAnimationFrame(now=>{last=now;tick(now)});
}
