# Rowlight
**Check a CSV before you import it into a spreadsheet or send it to a colleague.** Rowlight runs locally in a single HTML file. It has no external dependencies, analytics or upload step.
## Quick start
1. Open [index.html](index.html) on GitHub and choose **Download raw file**.
2. Open the saved file in a modern browser and click **Try sample**.
3. Choose **Open CSV** or drop a file onto the page. Filter the findings by check, then use the record numbers to review the original data.
4. **Export findings** saves a JSON report containing every finding, even when a filter is active. The report includes column names. Check those for sensitive information before sharing.
## What the sample should show
Six records, three columns, five flagged records and five findings. Record 1 is the header.
| Record | Check | Example |
| --- | --- | --- |
| 3 | Duplicate | Same fields as record 2 |
| 4 | Blank | Missing zone |
| 5 | Spacing | Extra space before South |
| 6 | Type | Text in a mostly numeric price column |
| 7 | Width | Two fields instead of three |
Select **Type** to see one result. Export and check that the JSON still contains all five. The original CSV remains unchanged.
## Scope and limits
- UTF-8 comma-delimited files with headers, up to 2 MiB, 300 columns and 150,000 cells. The header width multiplied by the data record count must also fit the cell limit.
- Quoted commas, escaped double quotes and multiline fields are supported. Record numbers can differ from physical line numbers.
- Duplicates match every parsed field exactly. Blank and repeated headers are also flagged. Rows with uneven widths skip field checks.
- A numeric hint requires five nonblank values and at least 80% simple decimal numbers. Identifiers, currencies and scientific notation may need manual review.
- The table displays the first 200 matching findings. Nothing is automatically deleted or corrected.
## Development
Run `node test.mjs` with Node.js 18 or later from a trusted checkout. The tests execute the parser and inspector from index.html. No package installation is needed.
For bug reports, include a small fictional CSV, expected findings and browser version. Keep real customer records private.
