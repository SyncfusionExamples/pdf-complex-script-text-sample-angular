# Create PDF Documents with Indic Complex Script Support in Angular Using the JavaScript PDF Library

This Angular TypeScript sample demonstrates how to generate PDF documents containing Indic complex script languages using the **Syncfusion JavaScript PDF Library**. The sample loads Unicode TrueType fonts dynamically, embeds them into the PDF document, and renders multilingual content with proper complex script shaping and Unicode text support.

The generated PDF showcases text rendering for multiple Indian languages, including Hindi, Marathi, Tamil, Telugu, Kannada, Malayalam, Bengali, Gujarati, Punjabi, and Odia. By enabling the `complexScript` property of `PdfStringFormat`, the library correctly renders language-specific glyph shaping, ligatures, vowel signs, conjunct characters, and other script-specific typographic features.

## Features Demonstrated

This sample illustrates how to:

- Create PDF documents programmatically.
- Load Unicode TrueType fonts from remote resources.
- Embed custom fonts into PDF documents.
- Render Indic complex scripts with proper text shaping.
- Display multilingual Unicode text using language-specific fonts.
- Configure `PdfStringFormat` for complex script rendering.
- Draw multilingual text using `PdfGraphics.drawString`.
- Render content across multiple PDF pages.
- Reuse loaded font resources efficiently through font caching.
- Apply custom document styling using brushes, fonts, and layouts.
- Generate and download PDF documents directly from an Angular application.

## Languages Demonstrated

The sample includes rendering support for the following Indic languages:

- Hindi
- Marathi
- Tamil
- Telugu
- Kannada
- Malayalam
- Bengali
- Gujarati
- Punjabi (Gurmukhi)
- Odia

## How It Works

The sample performs the following operations:

1. Loads Unicode TrueType fonts required for each supported language.
2. Creates a PDF document with custom page margins.
3. Enables complex script rendering using `PdfStringFormat.complexScript`.
4. Draws language headings using standard PDF fonts.
5. Renders multilingual paragraphs using corresponding Unicode fonts.
6. Automatically continues content on additional pages when required.
7. Saves the generated document as **MultilingualText.pdf**.

## Project Structure

### app.ts

The `createPdf()` method:

- Loads all required Unicode fonts asynchronously.
- Creates a new `PdfDocument`.
- Renders multilingual content using embedded TrueType fonts.
- Generates a multi-page PDF document.
- Saves the PDF as `MultilingualText.pdf`.
- Releases PDF resources after generation.

### Font Loading

The sample dynamically downloads font files from:

```text
https://document.syncfusion.com/content/pdf-resources/
```

The `loadFonts()` method:

- Identifies unique font files used by the sample.
- Downloads font resources as `Uint8Array`.
- Creates `PdfTrueTypeFont` instances.
- Stores fonts in a cache (`Map<string, PdfTrueTypeFont>`) for reuse.

### Complex Script Rendering

Complex script rendering is enabled through:

```typescript
const stringFormat = new PdfStringFormat(
    PdfTextAlignment.left
);

stringFormat.complexScript = true;
```

This ensures correct rendering of:

- Conjunct characters
- Ligatures
- Vowel modifiers
- Script-specific glyph substitutions
- Unicode text shaping

## Prerequisites

Ensure the following software is installed:

- Node.js
- Angular CLI

## Installation

Install the Syncfusion JavaScript PDF Library package:

```bash
npm install @syncfusion/ej2-pdf
```

Install project dependencies:

```bash
npm install
```

## Running the Application

Start the Angular development server:

```bash
ng serve
```

Then open:

```text
http://localhost:4200/pdf-complex-script-text-sample-angular/
```

The application sets:

```html
<base href="/pdf-complex-script-text-sample-angular/" />
```

in `src/index.html`. If the sample is hosted under a different repository or deployment path, update the `href` value accordingly.

Click **Generate PDF** to create and download the multilingual PDF document.

## Key APIs Used

| API | Description |
|------|-------------|
| `PdfDocument` | Creates and manages PDF documents. |
| `PdfPage` | Represents a PDF page. |
| `PdfGraphics` | Provides drawing capabilities on PDF pages. |
| `PdfTrueTypeFont` | Embeds and renders Unicode TrueType fonts. |
| `PdfStandardFont` | Renders standard PDF fonts. |
| `PdfBrush` | Applies colors when drawing text and graphics. |
| `PdfStringFormat` | Configures text layout and complex script rendering. |
| `PdfTextAlignment` | Controls text alignment. |
| `PdfPageSettings` | Defines page size and margin settings. |
| `PdfMargins` | Specifies page margins. |

## Output

The generated PDF contains:

- Multiple pages of multilingual content.
- Unicode text rendered using embedded Noto fonts.
- Proper Indic complex script shaping.
- Consistent layout and typography across supported languages.
- Embedded font resources for reliable viewing on any PDF reader.

## Additional Resources

### Documentation

- JavaScript PDF Library Documentation

### Product Page

- Syncfusion JavaScript PDF Library

### Font Resources

The sample uses Google Noto Unicode fonts to provide accurate rendering support for Indic scripts and multilingual text content.

## Conclusion

This sample demonstrates how to create multilingual PDF documents in Angular using the Syncfusion JavaScript PDF Library. By combining Unicode TrueType fonts with the `complexScript` rendering feature, developers can generate PDF documents that accurately display Indic languages and other complex writing systems while maintaining consistent rendering across platforms and PDF viewers.