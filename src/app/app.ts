import { Component } from '@angular/core';
import {
  PdfDocument,
  PdfPageSettings,
  PdfMargins,
  PdfPage,
  PdfBrush,
  PdfStringFormat,
  PdfTextAlignment,
  PdfTrueTypeFont,
  PdfStandardFont,
  PdfFontFamily,
  PdfFontStyle,
  PdfPen,
  PdfTextDirection,
} from '@syncfusion/ej2-pdf';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  /**
   * Generates a single-page PDF demonstrating complex script and multilingual text rendering.
   *
   * Flow:
   * 1) Create a PDF document and add a page with predefined margins.
   * 2) Draw document title and subtitle.
   * 3) Load and render multilingual language samples using Unicode TrueType fonts.
   * 4) Enable complex script shaping and RTL text rendering where required.
   * 5) Display Indic, Southeast Asian, and RTL language content in a card-based layout.
   * 6) Create interactive form fields with complex script support.
   * 7) Add a free-text annotation using a Unicode font.
   * 8) Draw footer information.
   * 9) Save and dispose the document.
   */
  async createPdf(): Promise<void> {
    let pdf: PdfDocument | null = null;
    try {
      const fonts: Map<string, PdfTrueTypeFont> = await loadFonts();
      pdf = new PdfDocument();
      renderSinglePage(pdf, fonts);
      renderMultilingualReport(pdf, fonts);
      pdf.save('MultilingualText.pdf');
    } catch (error) {
      console.error(error);
      alert('PDF generation failed: ' + (error as Error).message);
    } finally {
      if (pdf) {
        pdf.destroy();
      }
    }
  }
}

interface Language {
  name: string;
  font: string;
}
const FONT_URL: string =
  'https://document.syncfusion.com/content/pdf-resources/';
const languages: Language[] = [
  {
    name: 'Hindi',
    font: 'noto-sans-devanagari-regular.ttf',
  },
  {
    name: 'Marathi',
    font: 'noto-sans-devanagari-regular.ttf',
  },
  {
    name: 'Tamil',
    font: 'noto-sans-tamil-regular.ttf',
  },
  {
    name: 'Telugu',
    font: 'noto-sans-telugu-regular.ttf',
  },
  {
    name: 'Kannada',
    font: 'noto-sans-kannada-regular.ttf',
  },
  {
    name: 'Malayalam',
    font: 'noto-sans-malayalam-regular.ttf',
  },
  {
    name: 'Bengali',
    font: 'noto-sans-bengali-regular.ttf',
  },
  {
    name: 'Gujarati',
    font: 'noto-sans-gujarati-regular.ttf',
  },
  {
    name: 'Punjabi',
    font: 'noto-sans-gurmukhi-regular.ttf',
  },
  {
    name: 'Odia',
    font: 'noto-sans-oriya-regular.ttf'
  },
  {
    name: 'Sinhala',
    font: 'noto-sans-sinhala-regular.ttf',
  },
  {
    name: 'Urdu',
    font: 'noto-naskh-arabic-regular.ttf',
  }
];

interface ReportSection {
  language: string;
  font: string;
  rightToLeft?: boolean;
  paragraphs: string[];
  bugSamples: string[];
}
// Sections of the "Global Solar Almanac" report. Each paragraph embeds the customer-reported strings verbatim.
const reportSections: ReportSection[] = [
  {
    language: 'Hindi',
    font: 'noto-sans-devanagari-regular.ttf',
    paragraphs: [
      'इस वार्षिक पंचांग में ग्रहों का प्रदर्शित चित्र दिया गया है। सूर्य सौरमंडल का केंद्र है, और कर्म तथा विद्या के महत्व पर भी चर्चा की गई है।',
    ],
    bugSamples: ['प्रदर्शित', 'सूर्य', 'कर्म', 'विद्या'],
  },
  {
    language: 'Marathi',
    font: 'noto-sans-devanagari-regular.ttf',
    paragraphs: ['हा तक्ता सूर्यमालेतील ग्रहांची स्थिती स्पष्टपणे दर्शवितो.'],
    bugSamples: ['दर्शवितो'],
  },
  {
    language: 'Malayalam',
    font: 'noto-sans-malayalam-regular.ttf',
    paragraphs: [
      'ഈ റിപ്പോർട്ടിലെ പ്രദർശനം, പ്രവചനം, ക്ഷേത്രം എന്നീ വിഭാഗങ്ങൾ വായനക്കാർക്ക് ഏറെ ഉപകാരപ്രദമാണ്.',
    ],
    bugSamples: ['പ്രദർശനം', 'പ്രവചനം', 'ക്ഷേത്രം'],
  },
  {
    language: 'Telugu',
    font: 'noto-sans-telugu-regular.ttf',
    paragraphs: ['ఈ నివేదిక ప్రపంచం అంతటా ఉన్న జ్యోతిష్యం గురించి వివరిస్తుంది.'],
    bugSamples: ['ప్రపంచం', 'జ్యోతిష్యం'],
  },
  {
    language: 'Kannada',
    font: 'noto-sans-kannada-regular.ttf',
    paragraphs: ['ಈ ವರದಿಯು ಸಂಕೀರ್ಣ ಖಗೋಳ ಮಾಹಿತಿಯನ್ನು ಸರಳವಾಗಿ ತೋರಿಸುತ್ತದೆ.'],
    bugSamples: ['ತೋರಿಸುತ್ತದೆ', 'ಸಂಕೀರ್ಣ'],
  },
  {
    language: 'Bengali',
    font: 'noto-sans-bengali-regular.ttf',
    paragraphs: ['বিশ্ব জুড়ে সৌর তথ্য, রেন্ডারিং এবং প্রদর্শন এই প্রতিবেদনে রয়েছে।'],
    bugSamples: ['বিশ্ব', 'রেন্ডারিং', 'প্রদর্শন'],
  },
  {
    language: 'Gujarati',
    font: 'noto-sans-gujarati-regular.ttf',
    paragraphs: ['આ અહેવાલ સૂર્યમંડળની માહિતી સ્પષ્ટ રીતે દર્શાવે છે.'],
    bugSamples: ['દર્શાવે'],
  },
  {
    language: 'Odia',
    font: 'noto-sans-oriya-regular.ttf',
    paragraphs: ['ଦୁନିଆ ଭିତରେ ସୌର ସୂଚନାର ପ୍ରଦର୍ଶନ ଏହି ପ୍ରତିବେଦନରେ ଅଛି।'],
    bugSamples: ['ଦୁନିଆ', 'ପ୍ରଦର୍ଶନ'],
  },
  {
    language: 'Sinhala',
    font: 'noto-sans-sinhala-regular.ttf',
    paragraphs: ['ශ්රී ලංකාව පිළිබඳ සූර්ය තොරතුරු මෙම වාර්තාවේ ඇතුළත් වේ.'],
    bugSamples: ['ශ්රී කෙ කෛ කේ කො කෝ කෞ ලේඛනය කේතු දෛනික කෙටි පොත ලෝකය කෞශල්‍යය'],
  },
  {
    language: 'Urdu',
    font: 'noto-naskh-arabic-regular.ttf',
    rightToLeft: true,
    paragraphs: ['سورج زائچہ پیشگوئی', 'کلیدن 1872918.25'],
    bugSamples: ['سورج زائچہ پیشگوئی', 'کلیدن 1872918.25'],
  },
];
const pageMargin: number = 14;
const bodyFontSize: number = 14;
function renderSinglePage(
  pdf: PdfDocument,
  fonts: Map<string, PdfTrueTypeFont>
): void {
  const pageSettings: PdfPageSettings = new PdfPageSettings({ margins: new PdfMargins(pageMargin) });
  // Add a new page with predefined margins to the PDF document
  let page: PdfPage = pdf.addPage(pageSettings);
  // Get the graphics context of the created page for drawing operations
  let g = page.graphics;
  // Get the client width of the page
  const pageWidth: number = g.clientSize.width;
  // Define the primary color brush for headings and titles
  const primaryBrush = new PdfBrush({ r: 15, g: 76, b: 129 });
  // Define the dark brush for body text rendering
  const textBrush = new PdfBrush({ r: 33, g: 33, b: 33 });
  // Define the bold standard font for language names
  const langTitleFont: PdfStandardFont = new PdfStandardFont(
    PdfFontFamily.helvetica,
    11,
    PdfFontStyle.bold
  );
  // Create text format configured for left-to-right complex script text
  const stringFormat: PdfStringFormat = new PdfStringFormat(PdfTextAlignment.left);
  stringFormat.complexScript = true;
  stringFormat.lineSpacing = 3;

  // Hindi language
  g.drawString(
      'Hindi',
      langTitleFont,
      { x: 10, y: 10, width: pageWidth - 20, height: 20 },
      primaryBrush
  );
  // Retrieve the TrueType font matching the language from the loaded font cache
  const hindiFont: PdfTrueTypeFont =
      fonts.get('noto-sans-devanagari-regular.ttf') as PdfTrueTypeFont;
  // Draw the Hindi text with complex script support
  g.drawString(
      'नमस्ते दुनिया। यह उदाहरण हिंदी भाषा में जटिल लिपि रेंडरिंग को प्रदर्शित करता है। इस पाठ में संयुक्त अक्षर, मात्राएँ और विभिन्न शब्द संरचनाएँ शामिल हैं, जिससे PDF दस्तावेज़ में सही यूनिकोड टेक्स्ट प्रस्तुतीकरण और आकार निर्माण की पुष्टि की जा सकती है।',
      hindiFont,
      { x: 10, y: 35, width: pageWidth - 20, height: 100 },
      textBrush,
      stringFormat
  );

  // Tamil language
  g.drawString(
      'Tamil',
      langTitleFont,
      { x: 10, y: 150, width: pageWidth - 20, height: 20 },
      primaryBrush
  );
  const tamilFont: PdfTrueTypeFont =
      fonts.get('noto-sans-tamil-regular.ttf') as PdfTrueTypeFont;
  g.drawString(
      'வணக்கம் உலகம். இந்த எடுத்துக்காட்டு தமிழ் மொழியின் சிக்கலான எழுத்துரு வடிவமைப்பை காட்டுகிறது. இதில் உயிர்மெய் எழுத்துகள், குறில் மற்றும் நெடில் குறியீடுகள், மற்றும் பல்வேறு சொற்தொடர்கள் இடம்பெற்றுள்ளதால் PDF ஆவணங்களில் சரியான உரை வடிவமைப்பை சரிபார்க்கலாம்.',
      tamilFont,
      { x: 10, y: 175, width: pageWidth - 20, height: 120 },
      textBrush,
      stringFormat
  );

  // Telugu language
  g.drawString(
      'Telugu',
      langTitleFont,
      { x: 10, y: 290, width: pageWidth - 20, height: 20 },
      primaryBrush
  );
  const teluguFont: PdfTrueTypeFont =
      fonts.get('noto-sans-telugu-regular.ttf') as PdfTrueTypeFont;
  g.drawString(
      'హలో ప్రపంచం. ఈ ఉదాహరణ తెలుగు భాషలో సంక్లిష్ట లిపి ప్రదర్శనను చూపిస్తుంది. ఇందులో గుణింతాలు, సంయుక్తాక్షరాలు మరియు వివిధ పద నిర్మాణాలు ఉన్నాయి. దీని ద్వారా PDF పత్రంలో సరైన యూనికోడ్ పాఠ్య ప్రదర్శనను ధృవీకరించవచ్చు.',
      teluguFont,
      { x: 10, y: 315, width: pageWidth - 20, height: 100 },
      textBrush,
      stringFormat
  );

  // Kannada language
  g.drawString(
      'Kannada',
      langTitleFont,
      { x: 10, y: 430, width: pageWidth - 20, height: 20 },
      primaryBrush
  );
  const kannadaFont: PdfTrueTypeFont =
      fonts.get('noto-sans-kannada-regular.ttf') as PdfTrueTypeFont;
  g.drawString(
      'ನಮಸ್ಕಾರ ಪ್ರಪಂಚ. ಈ ಉದಾಹರಣೆ ಕನ್ನಡ ಭಾಷೆಯ ಸಂಕೀರ್ಣ ಲಿಪಿ ಬೆಂಬಲವನ್ನು ತೋರಿಸುತ್ತದೆ. ಇದರಲ್ಲಿ ಸಂಯುಕ್ತಾಕ್ಷರಗಳು, ಮಾತ್ರೆಗಳು ಮತ್ತು ವಿವಿಧ ಪದ ವಿನ್ಯಾಸಗಳು ಒಳಗೊಂಡಿವೆ. ಇದರಿಂದ PDF ದಸ್ತಾವೇಜಿನಲ್ಲಿ ಸರಿಯಾದ ಯುನಿಕೋಡ್ ಪಠ್ಯ ರೆಂಡರಿಂಗ್ ಅನ್ನು ಪರಿಶೀಲಿಸಬಹುದು.',
      kannadaFont,
      { x: 10, y: 455, width: pageWidth - 20, height: 100 },
      textBrush,
      stringFormat
  );

  // Malayalam language
  g.drawString(
      'Malayalam',
      langTitleFont,
      { x: 10, y: 570, width: pageWidth - 20, height: 20 },
      primaryBrush
  );
  const malayalamFont: PdfTrueTypeFont =
      fonts.get('noto-sans-malayalam-regular.ttf') as PdfTrueTypeFont;
  g.drawString(
      'ഹലോ ലോകം. മലയാള ഭാഷയിലെ സങ്കീർണ്ണ ലിപി പ്രദർശനം ഈ ഉദാഹരണം വ്യക്തമാക്കുന്നു. ഇതിൽ ചില്ലക്ഷരങ്ങൾ, സംയുക്താക്ഷരങ്ങൾ, സ്വരചിഹ്നങ്ങൾ എന്നിവ ഉൾപ്പെടുന്നു. PDF രേഖകളിൽ ശരിയായ യുണിക്കോഡ് ടെക്സ്റ്റ് റെൻഡറിംഗ് ഉറപ്പാക്കാൻ ഇത് സഹായിക്കുന്നു.',
      malayalamFont,
      { x: 10, y: 595, width: pageWidth - 20, height: 100 },
      textBrush,
      stringFormat
  );

  // Bengali language
  g.drawString(
      'Bengali',
      langTitleFont,
      { x: 10, y: 710, width: pageWidth - 20, height: 20 },
      primaryBrush
  );
  const bengaliFont: PdfTrueTypeFont =
      fonts.get('noto-sans-bengali-regular.ttf') as PdfTrueTypeFont;
  g.drawString(
      'হ্যালো বিশ্ব। এই উদাহরণটি বাংলা ভাষার জটিল লিপি রেন্ডারিং প্রদর্শন করে। এতে যুক্তাক্ষর, স্বরচিহ্ন এবং বিভিন্ন শব্দ গঠন অন্তর্ভুক্ত রয়েছে। ফলে PDF নথিতে সঠিক ইউনিকোড টেক্সট উপস্থাপন যাচাই করা সম্ভব হয়।',
      bengaliFont,
      { x: 10, y: 735, width: pageWidth - 20, height: 100 },
      textBrush,
      stringFormat
  );

  page = pdf.addPage(pageSettings);
  g = page.graphics;

  // Gujarati language
  g.drawString(
      'Gujarati',
      langTitleFont,
      { x: 10, y: 10, width: pageWidth - 20, height: 20 },
      primaryBrush
  );
  const gujaratiFont: PdfTrueTypeFont =
      fonts.get('noto-sans-gujarati-regular.ttf') as PdfTrueTypeFont;
  g.drawString(
      'નમસ્તે દુનિયા. આ ઉદાહરણ ગુજરાતી ભાષામાં જટિલ લિપિ રેન્ડરિંગ દર્શાવે છે. તેમાં માત્રાઓ, જોડાક્ષરો અને વિવિધ શબ્દરચનાઓનો સમાવેશ થાય છે. આ PDF દસ્તાવેજોમાં યોગ્ય યુનિકોડ ટેક્સ્ટ દર્શાવવામાં મદદ કરે છે.',
      gujaratiFont,
      { x: 10, y: 35, width: pageWidth - 20, height: 100 },
      textBrush,
      stringFormat
  );

  // Punjabi language
  g.drawString(
      'Punjabi',
      langTitleFont,
      { x: 10, y: 150, width: pageWidth - 20, height: 20 },
      primaryBrush
  );
  const punjabiFont: PdfTrueTypeFont =
      fonts.get('noto-sans-gurmukhi-regular.ttf') as PdfTrueTypeFont;
  g.drawString(
      'ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ ਦੁਨੀਆ। ਇਹ ਉਦਾਹਰਨ ਪੰਜਾਬੀ ਭਾਸ਼ਾ ਦੀ ਗੁੰਝਲਦਾਰ ਲਿਪੀ ਦੀ ਪੇਸ਼ਕਾਰੀ ਨੂੰ ਦਰਸਾਉਂਦੀ ਹੈ। ਇਸ ਵਿੱਚ ਲਗਾਂ, ਜੋੜ ਅੱਖਰ ਅਤੇ ਵੱਖ-ਵੱਖ ਸ਼ਬਦ ਬਣਤਰਾਂ ਸ਼ਾਮਲ ਹਨ। ਇਹ ਦਸਤਾਵੇਜ਼ਾਂ ਵਿੱਚ ਅੱਖਰਾਂ ਦੀ ਸਹੀ ਬਣਤਰ ਅਤੇ ਲਿਖਤ ਦੀ ਸਹੀ ਪੇਸ਼ਕਾਰੀ ਦੀ ਜਾਂਚ ਕਰਨ ਵਿੱਚ ਮਦਦ ਕਰਦੀ ਹੈ।',
      punjabiFont,
      { x: 10, y: 175, width: pageWidth - 20, height: 100 },
      textBrush,
      stringFormat
  );

  // Odia language
  g.drawString(
      'Odia',
      langTitleFont,
      { x: 10, y: 290, width: pageWidth - 20, height: 20 },
      primaryBrush
  );
  const odiaFont: PdfTrueTypeFont =
      fonts.get('noto-sans-oriya-regular.ttf') as PdfTrueTypeFont;
  g.drawString(
      'ନମସ୍କାର ଦୁନିଆ। ଏହି ଉଦାହରଣ ଓଡ଼ିଆ ଭାଷାର ଜଟିଳ ଲିପିର ସଠିକ୍ ପ୍ରଦର୍ଶନକୁ ଦର୍ଶାଏ। ଏଥିରେ ସଂଯୁକ୍ତ ବ୍ୟଞ୍ଜନ, ସ୍ୱରଚିହ୍ନ ଏବଂ ବିଭିନ୍ନ ଶବ୍ଦରଚନା ଅନ୍ତର୍ଭୁକ୍ତ ଅଛି। ଏହା ଦସ୍ତାବିଜରେ ଅକ୍ଷରଗୁଡ଼ିକର ସଠିକ୍ ଗଠନ ଏବଂ ପାଠ୍ୟର ସଠିକ୍ ପ୍ରଦର୍ଶନ ଯାଞ୍ଚ କରିବାରେ ସାହାଯ୍ୟ କରେ।',
      odiaFont,
      { x: 10, y: 315, width: pageWidth - 20, height: 100 },
      textBrush,
      stringFormat
  );

  // Marathi language
  g.drawString(
      'Marathi',
      langTitleFont,
      { x: 10, y: 430, width: pageWidth - 20, height: 20 },
      primaryBrush
  );
  const marathiFont: PdfTrueTypeFont =
      fonts.get('noto-sans-devanagari-regular.ttf') as PdfTrueTypeFont;
  g.drawString(
      'नमस्कार जग. हा नमुना मराठी भाषेतील जटिल लिपी रेंडरिंग दर्शवितो. या मजकुरामध्ये संयुक्त अक्षरे, मात्रा आणि विविध शब्दरचना समाविष्ट आहेत, ज्यामुळे PDF दस्तऐवजात योग्य युनिकोड मजकूर प्रदर्शनाची पडताळणी करता येते.',
      marathiFont,
      { x: 10, y: 455, width: pageWidth - 20, height: 100 },
      textBrush,
      stringFormat
  );
}
/**
 * Appends a multilingual "Global Solar Almanac" report after the language samples.
 * Each language gets its own headed section; text wraps within the page margins and
 * flows onto a new page when the remaining space is insufficient.
 */
function renderMultilingualReport(
  pdf: PdfDocument,
  fonts: Map<string, PdfTrueTypeFont>
): void {
  const pageSettings: PdfPageSettings = new PdfPageSettings({ margins: new PdfMargins(pageMargin) });
  let page: PdfPage = pdf.addPage(pageSettings);
  let g = page.graphics;
  const pageWidth: number = g.clientSize.width;
  const pageHeight: number = g.clientSize.height;
  const contentWidth: number = pageWidth - 20;
  const primaryBrush = new PdfBrush({ r: 15, g: 76, b: 129 });
  const textBrush = new PdfBrush({ r: 33, g: 33, b: 33 });
  const titleFont: PdfStandardFont = new PdfStandardFont(PdfFontFamily.helvetica, 20, PdfFontStyle.bold);
  const subtitleFont: PdfStandardFont = new PdfStandardFont(PdfFontFamily.helvetica, 11);
  const langTitleFont: PdfStandardFont = new PdfStandardFont(PdfFontFamily.helvetica, 11, PdfFontStyle.bold);
  const rulePen: PdfPen = new PdfPen({ r: 15, g: 76, b: 129 }, 1);
  const bugHighlightBrush: PdfBrush = new PdfBrush({ r: 255, g: 244, b: 153 });

  let y: number = 10;
  g.drawString('Global Solar Almanac', titleFont, { x: 10, y, width: contentWidth, height: 28 }, primaryBrush);
  y += 28;
  g.drawString(
    'A multilingual report on the Sun, rendered with complex script shaping',
    subtitleFont,
    { x: 10, y, width: contentWidth, height: 16 },
    textBrush
  );
  y += 20;
  g.drawLine(rulePen, { x: 10, y }, { x: pageWidth - 10, y });
  y += 14;

  for (const section of reportSections) {
    const font: PdfTrueTypeFont = fonts.get(section.font) as PdfTrueTypeFont;
    const format: PdfStringFormat = new PdfStringFormat(
      section.rightToLeft ? PdfTextAlignment.right : PdfTextAlignment.left
    );
    format.complexScript = true;
    format.lineSpacing = 3;
    if (section.rightToLeft) {
      format.textDirection = PdfTextDirection.rightToLeft;
    }
    const heights: number[] = section.paragraphs.map(
      (text: string) => font.measureString(text, contentWidth, format).height + 6
    );
    const bugText: string = section.bugSamples.join(' | ');
    const bugHeight: number = font.measureString(bugText, contentWidth, format).height + 8;
    const sectionHeight: number =
      20 +
      heights.reduce((sum: number, height: number) => sum + height, 0) +
      bugHeight +
      12;
    if (y + sectionHeight > pageHeight) {
      page = pdf.addPage(pageSettings);
      g = page.graphics;
      y = 10;
    }
    g.drawString(section.language, langTitleFont, { x: 10, y, width: contentWidth, height: 20 }, primaryBrush);
    y += 20;
    section.paragraphs.forEach((text: string, index: number) => {
      g.drawString(text, font, { x: 10, y, width: contentWidth, height: heights[index] }, textBrush, format);
      y += heights[index];
    });
    g.drawRectangle(
      { x: 10, y: y + 1, width: contentWidth, height: bugHeight },
      bugHighlightBrush
    );
    g.drawString(
      bugText,
      font,
      { x: 10, y, width: contentWidth, height: bugHeight },
      textBrush,
      format
    );
    y += bugHeight;
    y += 10;
  }
}
async function fetchAsUint8Array(url: string): Promise<Uint8Array> {
  const res: Response = await fetch(url, { cache: 'no-cache' });
  if (!res.ok) {
    throw new Error(`Failed to fetch ${url}: ${res.status} ${res.statusText}`);
  }
  return new Uint8Array(await res.arrayBuffer());
}
async function loadFonts(): Promise<Map<string, PdfTrueTypeFont>> {
  const uniqueFonts: string[] = Array.from(
    new Set(languages.map((language: Language) => language.font))
  );
  const results: Uint8Array[] = await Promise.all(
    uniqueFonts.map((font: string) => fetchAsUint8Array(FONT_URL + font))
  );
  const fonts: Map<string, PdfTrueTypeFont> = new Map<
    string,
    PdfTrueTypeFont
  >();
  uniqueFonts.forEach((font: string, index: number) => {
    fonts.set(font, new PdfTrueTypeFont(results[index], bodyFontSize));
  });
  return fonts;
}
