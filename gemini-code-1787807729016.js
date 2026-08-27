const companies = [
    { name: "Apple", country: "USA" },
    { name: "Dell", country: "USA" },
    { name: "HP", country: "USA" },
    { name: "Lenovo", country: "China" },
    { name: "Asus", country: "Taiwan" },
    { name: "Acer", country: "Taiwan" },
    { name: "MSI", country: "Taiwan" }
];

const listContainer = document.getElementById("company-list");

companies.forEach(company => {
    const li = document.createElement("li");
    li.textContent = `${company.name} - (${company.country})`;
    listContainer.appendChild(li);
});