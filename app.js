
  let cities = [];

    function addCity() {
      const input = document.getElementById("cityInput");
      const cityName = input.value.trim();

      if (cityName !== "") {
        cities.push(cityName); 
        updateDropdown();      
        input.value = "";      
      }
    }

    function updateDropdown() {
      const dropdown = document.getElementById("cityDropdown");
      dropdown.innerHTML = '<option disabled selected>Select a city</option>'; 

      for (let i = 0; i < cities.length; i++) {
        const option = document.createElement("option");
        option.text = cities[i];
        option.value = cities[i];
        dropdown.add(option);
      }
    }