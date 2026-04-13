document.getElementById("find").addEventListener("click", function () {
    var url = "https://dattebayo-api.onrender.com/characters"
    var Mydata = document.getElementById("pics").value.toLowerCase();

    fetch(url)
        .then(response => response.json())
        .then(data => {
        console.log(data)
        console.log(data.characters)

        data.characters.forEach(element => {
            console.log(element);
            if (Mydata === element.name.toLowerCase()) {
            document.getElementById("bilder").src = element.images[0];
            document.getElementById("name").innerText = element.name;
            document.getElementById("info2").innerText = "Birthdate: " + element.personal.birthdate;
            document.getElementById("info").innerText = "Tools: " + element.tools[0];
            document.getElementById("info3").innerText = "Unique traits: " + element.uniqueTraits[0];
        } else { 
            document.getElementById("name").innerText = "Unknown";
            document.getElementById("info2").innerText = "Birthdate: " + "Unknown";
            document.getElementById("info").innerText = "Tools: " + "Unknown";
            document.getElementById("info3").innerText = "Unique traits: " + "None";
            document.getElementById("bilder").src = "Unknown";
            }
        });
    })
})

    document.getElementById("pics").addEventListener("keydown", function(e) {
   if (e.key === "Enter") {
      e.preventDefault();
      document.getElementById("find").click();
    } 
    })