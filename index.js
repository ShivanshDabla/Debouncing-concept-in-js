// Simple debounce function
function debounce(func, delay) {
    let timer;
    return function (...args) {
      clearTimeout(timer); // clear previous timer
      timer = setTimeout(() => {
        func.apply(this, args); // execute function after delay
      }, delay);
    };
  }
  

// Function to run after typing stops
function handleSearch(event) {
    const query = event.target.value;
    document.getElementById("result").textContent = `Searching for: ${query}`;
    console.log("API call for:", query);
  }

  
// Wrap the function in debounce (wait 500ms)
  const debouncedSearch = debounce(handleSearch, 500);

    
  // Add to input event
  document.getElementById("searchBox").addEventListener("input", debouncedSearch);



