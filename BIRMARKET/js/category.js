

const category = document.getElementById('category');
const params = new URLSearchParams(location.search);
const categoryName = params.get('category');
category.innerText = categoryName;


function getData() {
    fetch(
        "https://raw.githubusercontent.com/mirafgan/PerfectJson/refs/heads/main/UmicoProducts.json",
    )
        .then((response) => response.json())
        .then((data) => {
            const filteredData = filterByCategory(data, categoryName);
            renderProducts(filteredData);
        })
        .catch((error) => {
            console.error("Error fetching data:", error);
        });
}

getData()

function filterByCategory(data, categoryName) {
    return data.filter(item => item.slugged_name === categoryName);
}


function renderProducts(data) {
    console.log({ data })
}