import React, { useState, useCallback } from 'react';
import { Input, Button, Badge, Card, CardContent } from '@/components/ui';
import { debounce } from '@/lib/utils';

interface FilterOptions {
  categories: string[];
  priceRange: [number, number];
  sortBy: string;
}

interface SearchFilterProps {
  onSearch?: (query: string) => void;
  onFilter?: (filters: FilterOptions) => void;
  categories?: string[];
  priceRange?: [number, number];
  sortOptions?: Array<{ value: string; label: string }>;
  placeholder?: string;
  showFilters?: boolean;
}

const DEFAULT_CATEGORIES = [
  'Computer Vision',
  'Natural Language Processing', 
  'Audio Processing',
  'Generative AI',
  'Classification',
  'Regression'
];

const DEFAULT_SORT_OPTIONS = [
  { value: 'popularity', label: 'Most Popular' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'recent', label: 'Most Recent' }
];

export default function SearchFilter({ 
  onSearch,
  onFilter,
  categories = DEFAULT_CATEGORIES,
  priceRange = [0, 1],
  sortOptions = DEFAULT_SORT_OPTIONS,
  placeholder = "Search AI models...",
  showFilters = true
}: SearchFilterProps) {
  const [query, setQuery] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedPriceRange, setSelectedPriceRange] = useState<[number, number]>(priceRange);
  const [sortBy, setSortBy] = useState('popularity');
  const [showAdvanced, setShowAdvanced] = useState(false);

  // Debounced search function
  const debouncedSearch = useCallback(
    debounce((searchQuery: string) => {
      onSearch?.(searchQuery);
    }, 300),
    [onSearch]
  );

  const handleQueryChange = (value: string) => {
    setQuery(value);
    debouncedSearch(value);
  };

  const handleCategoryToggle = (category: string) => {
    const newCategories = selectedCategories.includes(category)
      ? selectedCategories.filter(c => c !== category)
      : [...selectedCategories, category];
    
    setSelectedCategories(newCategories);
    
    onFilter?.({
      categories: newCategories,
      priceRange: selectedPriceRange,
      sortBy
    });
  };

  const handleSortChange = (newSortBy: string) => {
    setSortBy(newSortBy);
    onFilter?.({
      categories: selectedCategories,
      priceRange: selectedPriceRange,
      sortBy: newSortBy
    });
  };

  const clearFilters = () => {
    setSelectedCategories([]);
    setSelectedPriceRange(priceRange);
    setSortBy('popularity');
    setQuery('');
    onSearch?.('');
    onFilter?.({
      categories: [],
      priceRange,
      sortBy: 'popularity'
    });
  };

  const hasActiveFilters = selectedCategories.length > 0 || query.length > 0;

  return (
    <div className="space-y-4">
      {/* Search Input */}
      <div className="flex gap-2">
        <Input
          placeholder={placeholder}
          value={query}
          onChange={(e) => handleQueryChange(e.target.value)}
          className="flex-1"
        />
        <Button 
          variant="outline" 
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="shrink-0"
        >
          Filters {hasActiveFilters && `(${selectedCategories.length + (query ? 1 : 0)})`}
        </Button>
      </div>

      {/* Advanced Filters */}
      {showFilters && showAdvanced && (
        <Card>
          <CardContent className="space-y-4">
            {/* Sort Options */}
            <div>
              <label className="block text-sm font-medium mb-2">Sort by</label>
              <select
                value={sortBy}
                onChange={(e) => handleSortChange(e.target.value)}
                className="input w-full"
              >
                {sortOptions.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Categories */}
            <div>
              <label className="block text-sm font-medium mb-2">Categories</label>
              <div className="flex flex-wrap gap-2">
                {categories.map(category => (
                  <Badge
                    key={category}
                    variant={selectedCategories.includes(category) ? 'default' : 'outline'}
                    className="cursor-pointer hover:bg-primary/80 transition-colors"
                    onClick={() => handleCategoryToggle(category)}
                  >
                    {category}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Price Range: {selectedPriceRange[0].toFixed(3)} - {selectedPriceRange[1].toFixed(3)} ETH
              </label>
              <div className="flex gap-2 items-center">
                <input
                  type="range"
                  min={priceRange[0]}
                  max={priceRange[1]}
                  step="0.001"
                  value={selectedPriceRange[0]}
                  onChange={(e) => {
                    const newRange: [number, number] = [parseFloat(e.target.value), selectedPriceRange[1]];
                    setSelectedPriceRange(newRange);
                  }}
                  className="flex-1"
                />
                <input
                  type="range"
                  min={priceRange[0]}
                  max={priceRange[1]}
                  step="0.001"
                  value={selectedPriceRange[1]}
                  onChange={(e) => {
                    const newRange: [number, number] = [selectedPriceRange[0], parseFloat(e.target.value)];
                    setSelectedPriceRange(newRange);
                  }}
                  className="flex-1"
                />
              </div>
            </div>

            {/* Clear Filters */}
            {hasActiveFilters && (
              <div className="flex justify-end">
                <Button variant="outline" onClick={clearFilters}>
                  Clear All Filters
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Active Filters Display */}
      {hasActiveFilters && (
        <div className="flex flex-wrap gap-2 items-center">
          <span className="text-sm text-muted-foreground">Active filters:</span>
          {query && (
            <Badge variant="secondary" className="gap-1">
              Search: "{query}"
              <button 
                onClick={() => handleQueryChange('')}
                className="ml-1 hover:text-destructive"
              >
                ×
              </button>
            </Badge>
          )}
          {selectedCategories.map(category => (
            <Badge key={category} variant="secondary" className="gap-1">
              {category}
              <button 
                onClick={() => handleCategoryToggle(category)}
                className="ml-1 hover:text-destructive"
              >
                ×
              </button>
            </Badge>
          ))}
        </div>
      )}
    </div>
  );
}
