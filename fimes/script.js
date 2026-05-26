const filmes = [
  {
    nome: "Filme Missao impossivel acerto final",
    genero: "Ação",
    ano: "2025",
    imagem: "https://cinema-em-cena.nyc3.cdn.digitaloceanspaces.com/reviews/1855/yKQjrwgEkPOGel3JKT2neJzu0jh.jpg"
  },
  {
    nome: "Filme Jester: A Morte Sorri",
    genero: "Terror",
    ano: "2023",
    imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSfYvY8gfvMa5q2g_Zd7cCRVfwCHfhdiDxb7g&s"
  },
  {
    nome: "Filme until dawn ",
    genero: "Terror",
    ano: "2025",
    imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnClp75SKoKN5R_lntDarDeMO6zTW0wpccFw&s"
  },
  {
    nome: "Filme Shooting Stars - A Vida de LeBron James",
    genero: "Drama",
    ano: "2023",
    imagem: "https://m.media-amazon.com/images/M/MV5BOWQ0MWIxNDUtZjJkNS00MWI1LTk0MWEtMzQzZjk5OGM3OWUyXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
  },
  {
    nome: "Filme Duna: Parte Dois",
    genero: "Ficção",
    ano: "2024",
    imagem: "https://m.media-amazon.com/images/M/MV5BNzk5MTE4YTUtNGU2My00MTYxLWE5NGItODk4YWFkOWYyMjA5XkEyXkFqcGc@._V1_.jpg"
  },

    {
    nome: "Filme homem aranha sem volta para casa",
    genero: "Ação",
    ano: "2021",
    imagem: "https://upload.wikimedia.org/wikipedia/pt/thumb/0/00/Spider-Man_No_Way_Home_poster.jpg/250px-Spider-Man_No_Way_Home_poster.jpg"
  },
  {
    nome: "Filme Barbie",
    genero: "Comédia",
    ano: "2023",
    imagem: "https://br.web.img3.acsta.net/pictures/23/06/21/21/10/1335465.jpg"
  },
  {
    nome: "Filme until dawn ",
    genero: "Terror",
    ano: "2025",
    imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnClp75SKoKN5R_lntDarDeMO6zTW0wpccFw&s"
  },
  {
    nome: "Filme Land",
    genero: "Drama",
    ano: "2021",
    imagem: "https://m.media-amazon.com/images/I/71iiVxyCuxL._AC_UF894,1000_QL80_.jpg"
  },
  {
    nome: "Filme Venom: A Última Rodada",
    genero: "Ficção",
    ano: "2024",
    imagem: "https://www.sonypictures.com.br/sites/brazil/files/2024-12/sony_banner_venom_1400x2100.jpg"
  }
];


for(let i = 6; i <= 20; i++){

  const generos = ["Ação","Comédia","Terror","Drama","Ficção"];
  const anos = ["2024","2025","2023","2021"];

  filmes.push({
    nome: `Filme ${i}`,
    genero: generos[Math.floor(Math.random()*generos.length)],
    ano: anos[Math.floor(Math.random()*anos.length)],
    imagem: `https://picsum.photos/300/400?random=${i}`
  });
}

const listaFilmes = document.getElementById("listaFilmes");
const filtroGenero = document.getElementById("genero");
const filtroAno = document.getElementById("ano");

function mostrarFilmes(){

  listaFilmes.innerHTML = "";

  const genero = filtroGenero.value;
  const ano = filtroAno.value;

  const filtrados = filmes.filter(filme => {

    const generoOk = genero === "todos" || filme.genero === genero;
    const anoOk = ano === "todos" || filme.ano === ano;

    return generoOk && anoOk;
  });

  filtrados.forEach(filme => {

    listaFilmes.innerHTML += `
      <div class="filme">
        <img src="${filme.imagem}" alt="${filme.nome}">
        <div class="info">
          <h2>${filme.nome}</h2>
          <p>🎭 ${filme.genero}</p>
          <p>📅 ${filme.ano}</p>
        </div>
      </div>
    `;
  });
}

filtroGenero.addEventListener("change", mostrarFilmes);
filtroAno.addEventListener("change", mostrarFilmes);

mostrarFilmes();