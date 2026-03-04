// Snack 1
// Ottieni il titolo di un post con una Promise.

// Crea una funzione getPostTitle(id) che accetta un id e restituisce una Promise che recupera il titolo di un post dal link https://dummyjson.com/posts/{id}

// 🎯 Bonus: Ottieni l'intero post con l'autore
// Crea una funzione getPost(id) che recupera l'intero post. Concatena una seconda chiamata che aggiunge una proprietà user che contiene i dati dell'autore, recuperati dalla chiamata https://dummyjson.com/users/{post.userId}.

// const getPostTitle = (id) =>
//   new Promise((resolve, reject) => {
//     fetch(`https://dummyjson.com/posts/${id}`)
//       .then((response) => response.json())
//       .then((data) => resolve(data.title))
//       .catch(reject);
//   });

// getPostTitle(1)
//   .then((data) => console.log(data))
//   .catch((error) => console.error(error));

// // Bonus

// const getPost = (id) =>
//   new Promise((resolve, reject) => {

//     let savedPost;

//     fetch(`https://dummyjson.com/posts/${id}`)
//       .then((response) => response.json())
//       .then((post) => {
//         savedPost = post;
//         return fetch(`https://dummyjson.com/users/${post.userId}`);
//       })
//       .then((response) => response.json())
//       .then((user) => resolve({...savedPost, user}))
//       .catch(reject);
//   });

// getPost(1)
//   .then((data) => console.log(data))
//   .catch((error) => console.error(error));

// Snack 2
// Crea la funzione lanciaDado() che restituisce una Promise che, dopo 3 secondi, genera un numero casuale tra 1 e 6.
// Tuttavia, nel 20% dei casi, il dado si "incastra" e la Promise va in reject.

// 🎯 Bonus: HOF con closure per memorizzare l'ultimo lancio
// Modifica la funzione in creaLanciaDado(), che restituisce una closure che memorizza l'ultimo risultato.
// Se il numero esce due volte di fila, stampa "Incredibile!".

function creaLanciaDado() {
  let ultimoLancio = 0;
  return function lanciaDado() {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const lancioRandom = Math.floor(Math.random() * 6) + 1;
        const dadoIncastrato = Math.floor(Math.random() * 100) + 1;
        if (dadoIncastrato > 20) {
          const message =
            ultimoLancio === lancioRandom
              ? `${lancioRandom} Incredibile`
              : `${lancioRandom}`;
          ultimoLancio = lancioRandom;
          resolve(message);
        } else {
          reject("Il dado si è incastrato");
        }
      }, 3000);
    });
  };
}

const lanciaDado = creaLanciaDado();

const id = setInterval(() => {
  lanciaDado()
    .then((lancio) => console.log(lancio))
    .catch((error) => console.error(error));
}, 3000);

setTimeout(() => {clearInterval(id)}, 21000)
