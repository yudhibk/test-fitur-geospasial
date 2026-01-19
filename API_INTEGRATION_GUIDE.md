## API Integration Guide

### Current Setup

The project currently uses **mock data** in `src/data/mockData.js` for development and testing.

### Switching to Real API Data

#### Step 1: Create a Data Fetching Hook

Create `src/hooks/useSebaranData.js`:

```javascript
import { useState, useEffect } from 'react';

export const useSebaranData = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/api/sebaran`
        );
        if (!response.ok) throw new Error('Failed to fetch data');
        const result = await response.json();
        setData(result);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return { data, loading, error };
};
```

#### Step 2: Update Environment Variables

Create `.env.local`:

```
VITE_API_URL=http://localhost:3000
```

#### Step 3: Update SebaranPengguna Component

Replace the static imports with the hook:

```javascript
import { useSebaranData } from '../hooks/useSebaranData';

const SebaranPengguna = () => {
  const { data, loading, error } = useSebaranData();

  if (loading) return <div>Memuat data...</div>;
  if (error) return <div>Error: {error}</div>;
  if (!data) return <div>Tidak ada data</div>;

  // Use data instead of mockData
  const { usersByCategory, bookCollections, regionCoverage } = data;
  const regionalDistribution = data.regions;
  const statistics = data.statistics;

  // ... rest of component
};
```

### Expected API Response Format

Your backend API should return data in this structure:

```json
{
  "usersByCategory": [
    {
      "name": "Pelajar",
      "value": 2500,
      "color": "#3B82F6"
    }
  ],
  "bookCollections": [
    {
      "name": "Fiksi",
      "value": 15000,
      "color": "#EC4899"
    }
  ],
  "regionCoverage": [
    {
      "name": "Jawa",
      "value": 42,
      "color": "#3B82F6"
    }
  ],
  "regions": [
    {
      "id": "bandung",
      "name": "Bandung",
      "province": "Jawa Barat",
      "bookCollections": 2850,
      "users": 1200,
      "coordinates": [-6.9175, 107.6052]
    }
  ],
  "statistics": {
    "totalUsers": 6000,
    "totalBookCollections": 41500,
    "totalRegions": 95,
    "activeProvinces": 34
  }
}
```

### Backend Implementation Example (Node.js/Express)

```javascript
app.get('/api/sebaran', async (req, res) => {
  try {
    // Query your database
    const userStats = await db.getUsersByCategory();
    const bookStats = await db.getBooksByType();
    const regionStats = await db.getRegionCoverage();
    const regionalData = await db.getRegionalDistribution();
    const totalStats = await db.getTotalStatistics();

    res.json({
      usersByCategory: userStats,
      bookCollections: bookStats,
      regionCoverage: regionStats,
      regions: regionalData,
      statistics: totalStats
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
```

### Handling Loading and Error States

Update component to show loading/error UI:

```javascript
// Add to SebaranPengguna.jsx
const { data, loading, error } = useSebaranData();

if (loading) {
  return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
    </div>
  );
}

if (error) {
  return (
    <div className="min-h-screen bg-red-50 flex items-center justify-center">
      <div className="bg-red-100 border-l-4 border-red-500 p-4">
        <p className="font-bold text-red-800">Error loading data</p>
        <p className="text-red-700">{error}</p>
      </div>
    </div>
  );
}

if (!data) {
  return <div>No data available</div>;
}
```

### Caching Data

To avoid repeated API calls:

```javascript
// src/hooks/useSebaranData.js with cache
import { useState, useEffect } from 'react';

const CACHE_KEY = 'sebaranData';
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

export const useSebaranData = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Check cache first
    const cachedData = localStorage.getItem(CACHE_KEY);
    const cacheTime = localStorage.getItem(`${CACHE_KEY}_time`);
    
    if (cachedData && cacheTime && Date.now() - parseInt(cacheTime) < CACHE_DURATION) {
      setData(JSON.parse(cachedData));
      setLoading(false);
      return;
    }

    const fetchData = async () => {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/api/sebaran`
        );
        if (!response.ok) throw new Error('Failed to fetch data');
        const result = await response.json();
        
        // Cache the data
        localStorage.setItem(CACHE_KEY, JSON.stringify(result));
        localStorage.setItem(`${CACHE_KEY}_time`, Date.now().toString());
        
        setData(result);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return { data, loading, error };
};
```

### Testing with Mock Data

Keep mock data for development:

```javascript
// src/data/mockData.js
export const getMockData = () => ({
  usersByCategory: [...],
  bookCollections: [...],
  regionCoverage: [...],
  regions: [...],
  statistics: {...}
});

// Use in component
const useDevelopmentData = process.env.NODE_ENV === 'development';
const dataSource = useDevelopmentData ? mockData : realApiData;
```

### Data Harvesting Implementation

For collecting regional data via web scraping:

```javascript
// src/services/harvest.js
export const harvestRegionalData = async () => {
  const regions = ['Jakarta', 'Bandung', 'Surabaya', ...];
  
  const data = await Promise.all(
    regions.map(async (region) => {
      const response = await fetch(`/api/harvest/${region}`);
      return response.json();
    })
  );

  return data;
};
```

### Production Checklist

- [ ] Replace all mockData with API calls
- [ ] Implement error handling
- [ ] Add loading states
- [ ] Set up caching strategy
- [ ] Configure CORS properly
- [ ] Add API authentication/tokens
- [ ] Test with real database
- [ ] Monitor API performance
- [ ] Set up monitoring/logging

### Common Issues & Solutions

**CORS Error**
```javascript
// Backend should include
res.header('Access-Control-Allow-Origin', 'http://localhost:5173');
res.header('Access-Control-Allow-Methods', 'GET, POST');
res.header('Access-Control-Allow-Headers', 'Content-Type');
```

**API Rate Limiting**
```javascript
// Add exponential backoff
const fetchWithRetry = async (url, retries = 3) => {
  for (let i = 0; i < retries; i++) {
    try {
      const response = await fetch(url);
      if (response.ok) return response.json();
      if (response.status === 429) {
        await new Promise(resolve => setTimeout(resolve, Math.pow(2, i) * 1000));
        continue;
      }
    } catch (error) {
      if (i === retries - 1) throw error;
    }
  }
};
```

---

For more details, check [API Integration Best Practices](https://react.dev/learn/synchronizing-with-effects)
