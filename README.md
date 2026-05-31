# EliteStay Lahore - Data Science & Web Scraping Project

## Overview
This project is a comprehensive data science initiative focused on scraping, analyzing, and visualizing data for premium accommodations in Lahore. The project integrates web scraping techniques, exploratory data analysis (EDA), and a responsive web-based dashboard to present the findings interactively.

## Features
- **Web Scraping:** Automated extraction of accommodation data (prices, ratings, locations, etc.) using Python (`BeautifulSoup`, `Playwright`).
- **Exploratory Data Analysis (EDA):** Deep dive into the data using `pandas`, `matplotlib`, and `seaborn` to uncover insights regarding pricing trends, location advantages, and guest ratings.
- **Interactive Web Dashboard:** A user-friendly, responsive frontend interface built with HTML, CSS, and Vanilla JavaScript. It allows users to search, filter (by price, distance, rating), and sort the scraped property data dynamically.

## Project Structure
- `01_scraping.ipynb`: Jupyter Notebook detailing the step-by-step web scraping process and data collection.
- `02_eda.ipynb`: Jupyter Notebook containing data cleaning and exploratory data analysis.
- `index.html` / `styles.css` / `script.js`: Frontend files for the EliteStay web interface.
- `data.js` / `accommodations.json`: The raw and processed datasets containing property information.
- `requirements.txt`: List of Python dependencies required to run the notebooks.
- `discussion.docx`: Detailed project discussion, methodology, and findings.

## Installation & Usage

### 1. Clone the repository
```bash
git clone https://github.com/pythonworl/DataScience_WebscrappingProject.git
cd DataScience_WebscrappingProject
```

### 2. Install Dependencies
Ensure you have Python installed, then install the necessary packages:
```bash
pip install -r requirements.txt
```

### 3. Explore the Data
- Open `01_scraping.ipynb` to see how the data was gathered.
- Open `02_eda.ipynb` to view the analysis and visualizations.

### 4. View the Web Dashboard
Simply open the `index.html` file in any modern web browser to interact with the EliteStay Lahore dashboard and explore the properties.

## Technologies Used
- **Data Science:** Python, Pandas, BeautifulSoup4, Playwright, Matplotlib, Seaborn
- **Frontend:** HTML5, CSS3, JavaScript (ES6)
