

const fetchAndDisplayUsers = async () => {
    
    const usersContainer = document.getElementById('users-container');

    try {
    
        const response = await fetch("https://reqres.in/api/users", {
            headers: {
                "x-api-key": "reqres-free-v1"
            }
        });

       
        if (!response.ok) {
            throw new Error('Error al obtener los datos de la API.');
        }

       
        const { data: users } = await response.json();

        usersContainer.innerHTML = '';

        
        users.forEach(user => {
            
            const col = document.createElement('div');
            col.className = 'col';

          
            const card = document.createElement('div');
            card.className = 'card h-100'; 
          
            card.innerHTML = `
                <div class="card-body">
                    <img src="${user.avatar}" class="user-avatar" alt="Avatar de ${user.first_name} ${user.last_name}">
                    <div class="user-info">
                        <h5 class="card-title mb-0">${user.first_name} ${user.last_name}</h5>
                        <p class="card-text user-email">${user.email}</p>
                    </div>
                    <span class="user-id">${user.id}</span>
                </div>
            `;

            
            col.appendChild(card);
            usersContainer.appendChild(col);
        });

    } catch (error) {
        console.error('Ha ocurrido un error:', error);
        usersContainer.innerHTML = '<p class="text-danger">No se pudo cargar la lista de usuarios. Por favor, inténtelo de nuevo más tarde.</p>';
    }
};


document.addEventListener('DOMContentLoaded', fetchAndDisplayUsers);

