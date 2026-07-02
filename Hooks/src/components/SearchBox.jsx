import { useRef, useState, useEffect } from 'react';
import './SearchBox.css';

function SearchBox() {
  const inputRef = useRef(null);
  const renderCount = useRef(0);
  const [query, setQuery] = useState('');

  renderCount.current += 1;

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  return (
    <div>
      <input
        ref={inputRef}
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search..."
      />
      <p>You typed: {query || '(nothing yet)'}</p>
      <p>Component has rendered {renderCount.current} time(s)</p>
    </div>
  );
}

export default SearchBox;