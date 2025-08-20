let fetchApi = async () => {
  let response = await fetch("https://dummyjson.com/products");
  console.log(response);
  let data = await response.json();
  console.log(data.products);

  let tbody = document.getElementById("tbody");
  console.log(tbody);
  data.products.map((m) => {
    console.log(m);
    tbody.innerHTML += `
    <tr>
      <td>${m.id}</td>
      <td>${m.title}</td>
      <td>${m.description}</td>
      <td>${m.price}</td>
      <td>${m.rating}</td>
      <td>${m.brand}</td>
      <td><img src="${m.images[0]}" width="50" height="50" style="object-fit:contain;"></td>
    </tr>
    `;
  });
};

fetchApi();
