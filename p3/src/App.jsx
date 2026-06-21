function App() {
  const posts = [
    {
      id: 1,
      title: "Travel Blog",
      author: "Parina",
      image: "/travel.jpg",
      content: "Exploring beautiful places around India.",
      color: "#FFDAB9"
    },
    {
      id: 2,
      title: "Food Blog",
      author: "Parina",
      image: "/food.jpg",
      content: "Trying delicious cuisines.",
      color: "#E6E6FA"
    },
    {
      id: 3,
      title: "Tech Blog",
      author: "Parina",
      image: "/tech.jpg",
      content: "Learning React and building projects.",
      color: "#D8BFD8"
    }
  ];

  return (
    <div>
      <h1 style={{ textAlign: "center" }}>My Blog</h1>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px"
        }}
      >
        {posts.map(post => (
          <div
            key={post.id}
            style={{
              backgroundColor: post.color,
              width: "250px",
              padding: "15px",
              textAlign: "center",
              borderRadius: "10px"
            }}
          >
            <img
              src={post.image}
              width="200"
              height="150"
              style={{ objectFit: "cover" }}
            />

            <h2>{post.title}</h2>

            <h4>By {post.author}</h4>

            <p>{post.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;