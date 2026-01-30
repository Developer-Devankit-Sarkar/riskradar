# RiskRadar

**An AI-powered browser extension to detect malicious links and executable files in real-time.**

---

## Overview

This browser extension uses artificial intelligence to evaluate the risk of links and executable files. It provides users with a **risk percentage** to indicate how dangerous a link or file might be.

**Features:**  
- **Real-time risk assessment:** Hover over a link on desktop to see its risk percentage.  
- **Mobile-friendly:** Tap once to view the risk percentage, tap again to access the link.  
- **Executable file detection:** Checks downloaded executable files for potential malware.  
- **User-friendly interface:** Easy and clear visualization of risks without interrupting browsing.  

---

## How It Works

1. The extension sends the URL or file metadata to an AI model.  
2. The AI model analyzes it based on trained features (e.g., URL structure, file signatures, known malware patterns).  
3. The extension displays a **risk percentage**:  
   - Green (0–30%): Safe  
   - Yellow (31–70%): Caution  
   - Red (71–100%): High risk  

**Mobile Behavior:**  
Since hovering is not available on mobile devices, clicking a link shows its risk percentage. Clicking a second time allows access to the link if the user chooses to proceed.

---

## Installation

1. Clone or download this repository.  
2. Load the extension in your browser (Chrome/Edge/Firefox) as an **unpacked extension**.  
3. Enjoy safe browsing with AI-powered risk detection!  

---

## Credits

This project is developed by the **Axiom Researcher Team**.

**Team Members:**  
- Sourish - ẞ3 ( Leader )
- Rudra Kumar
- Priyanshi Tah
- Shivanjali
- Shri Rakshitha. B
- Siddhi Gutch
- Dinesh karthik
- Devankit Sarkar
- Navika Dixit
- Atharva Gupta
- Anukriti Tomar

**Dataset Used:**  
- LegitPhish Dataset - https://data.mendeley.com/datasets/hx4m73v2sf/1
- EMBER dataset - https://github.com/elastic/ember

We thank all contributors and dataset providers for making this project possible.
