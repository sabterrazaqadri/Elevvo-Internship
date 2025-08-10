const posts = [
  { title: "AI in 2025", category: "Tech", date: "2025-07-01", image: "https://tse2.mm.bing.net/th/id/OIP.NSNdETq_VFJyj8Mu3rXy5gHaHa?rs=1&pid=ImgDetMain&o=7&rm=3", description: "A look at future AI trends." },
  { title: "Exploring Skardu", category: "Travel", date: "2025-06-15", image: "https://tse2.mm.bing.net/th/id/OIP.RkpUWA9FIp2pBnWkQFndYwHaHa?rs=1&pid=ImgDetMain&o=7&rm=3", description: "My adventure in Skardu." },
  { title: "React vs Vanilla", category: "Tech", date: "2025-05-25", image: "https://www.squash.io/wp-content/uploads/2023/11/css-series.jpg", description: "Which one should you choose?" },
  { title: "Best Biryani Spots", category: "Food", date: "2025-07-12", image: "https://www.licious.in/blog/wp-content/uploads/2022/06/chicken-hyderabadi-biryani-01.jpg", description: "Top biryani joints in Karachi." },
  { title: "Dubai Travel Tips", category: "Travel", date: "2025-04-10", image: "https://tse3.mm.bing.net/th/id/OIP.g3j-NIHJ-LYN9ByMYX8nlwHaGm?rs=1&pid=ImgDetMain&o=7&rm=3", description: "Affordable travel guide." },
  { title: "AI Agents in Action", category: "Tech", date: "2025-07-25", image: "https://tse2.mm.bing.net/th/id/OIP.7T5pMoBz7dsBllOSXamURwHaHZ?rs=1&pid=ImgDetMain&o=7&rm=3", description: "Building smart agents." },
];

const perPage = 3;
let currentPage = 1;

const container = document.getElementById("blogPostsContainer");
const categoryFilter = document.getElementById("categoryFilter");
const searchInput = document.getElementById("searchInput");
const pageNumber = document.getElementById("pageNumber");

function renderPosts() {
  const keyword = searchInput.value.toLowerCase();
  const selectedCategory = categoryFilter.value;

  const filtered = posts.filter(post =>
    (selectedCategory === "All" || post.category === selectedCategory) &&
    post.title.toLowerCase().includes(keyword)
  );

  const start = (currentPage - 1) * perPage;
  const paginated = filtered.slice(start, start + perPage);

  container.innerHTML = paginated.map(post => `
    <div class="card">
      <img src="${post.image}" alt="${post.title}">
      <div class="card-content">
        <h3>${post.title}</h3>
        <p>${post.description}</p>
        <span>${post.date}</span>
      </div>
    </div>
  `).join("");

  pageNumber.textContent = currentPage;

  document.getElementById("prevPage").disabled = currentPage === 1;
  document.getElementById("nextPage").disabled = start + perPage >= filtered.length;
}

categoryFilter.addEventListener("change", () => {
  currentPage = 1;
  renderPosts();
});

searchInput.addEventListener("input", () => {
  currentPage = 1;
  renderPosts();
});

document.getElementById("prevPage").addEventListener("click", () => {
  currentPage--;
  renderPosts();
});

document.getElementById("nextPage").addEventListener("click", () => {
  currentPage++;
  renderPosts();
});

renderPosts();
