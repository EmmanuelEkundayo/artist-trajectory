# Artist Trajectory

**Data-driven predictions of artist streaming trajectories based on trimmed statistical analysis**

## 🎯 Overview

Artist Trajectory analyzes the top 100 Spotify artists using advanced statistical methods to predict their future streaming success. By removing outliers (top/bottom 10% of songs) and analyzing trimmed means, medians, and skewness, we provide insights into which artists have sustainable success versus those dependent on viral hits.

## 📊 Methodology

### Trimmed Mean
We remove the top 10% and bottom 10% of each artist's songs to eliminate outliers and calculate a true average performance.

### Median Analysis
The median stream count reveals typical song performance, unaffected by viral hits or flops.

### Skewness Factor
Measures consistency. Lower skew = more reliable hits. Higher skew = dependent on few mega-hits.

## 🚀 Trajectory Categories

- **Rising Star**: High trimmed average, low skewness, consistent hit-making ability
- **Consistent Performer**: Reliable output across many tracks with moderate skewness
- **Hit Dependent**: High skewness indicates success relies on a few mega-hits
- **Declining**: Lower averages despite many tracks, may need reinvention

## 🛠️ Tech Stack

- **Frontend**: Vanilla HTML, CSS, JavaScript
- **Data Source**: Kworb.net Spotify streaming data
- **Analysis**: Python (BeautifulSoup, Pandas, SciPy)

## 📈 Features

- Search and filter by artist name
- Filter by trajectory type
- Sortable columns
- Detailed trajectory predictions for each artist
- Responsive design

## 🎨 Design

Modern dark theme with:
- Gradient accents
- Smooth animations
- Interactive hover effects
- Premium typography (Inter, JetBrains Mono)

## 📝 Data Collection

The data was collected using a custom Python scraper that:
1. Fetches top 100 artists from Kworb
2. Visits each artist's page to get individual song streams
3. Removes top/bottom 10% outliers
4. Calculates trimmed mean, median, and skewness
5. Generates trajectory predictions

## 🌐 Deployment

Deployed on Vercel for fast, reliable hosting.

## 👨‍💻 Author

**Mental and technical Gymnastics done by Emmanuel Ekundayo, 2025**

## 📄 License

MIT

---

*Predictions are based on historical streaming data and statistical analysis. Actual results may vary.*
