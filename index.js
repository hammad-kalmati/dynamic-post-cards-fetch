async function handleData() {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts');
    const data = await response.json();
    
    showCards(data);
}

function showCards(products) {
    const container = document.getElementById('container');
    container.innerHTML = '';
    
    products.forEach(element => {
        let { title , body , id } = element;

        container.innerHTML += `
                    <div class="card">
                        <h4>User Id : ${id}</h4>
                        <h3>${title}</h3>
                        <p>${body}</p>
                    </div>
                `;
    });
}

handleData();
