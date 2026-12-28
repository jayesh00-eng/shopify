
// API URL
let url = "https://api.rootnet.in/covid19-in/stats/latest";

// Table
let table = document.getElementById("tableBody");

// Search Input
let search = document.getElementById("search");

fetch(url)
.then(res => res.json())
.then(data => {

    let states = data.data.regional;

    states.forEach((item, index) => {

        table.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${item.loc}</td>
                <td>${item.confirmedCasesIndian}</td>
                <td>${item.confirmedCasesForeign}</td>
                <td>${item.discharged}</td>
                <td>${item.deaths}</td>
                <td>${item.totalConfirmed}</td>
            </tr>
        `;

    });

});

search.addEventListener("input", function() {

    let value = search.value.toLowerCase();

    let rows = table.getElementsByTagName("tr");

    for (let i = 0; i < rows.length; i++) {

        let name = rows[i].getElementsByTagName("td")[1];

        if (name.innerText.toLowerCase().includes(value)) {

            rows[i].style.display = "";

        } else {

            rows[i].style.display = "none";

        }

    }

});
