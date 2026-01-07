//api calling with async/await
const getDetails = async (id) => {
  //request data gathering logic
  let userId = document.getElementById("userIdInput").value;
  let para = document.getElementById("loading");
  let result = document.getElementById("sample");

  //validation logic
  if (userId == "" || userId <= 0) {
    para.style.display = "none";
    result.innerHTML = "<h3>Please enter a valid user ID.</h3>";
    return;
  }

  para.style.display = "block";
  result.innerHTML = "";
  //business logic
  try {
    const [userResult, postResult] = await Promise.all([
      fetch(`https://jsonplaceholder.typicode.com/users/${userId}`),
      fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`),
    ]);
    const userData = await userResult.json();
    const postsData = await postResult.json();
    para.style.display = "none";
    const postsList = postsData
      .map((post) => `<li>${post.title}</li>`)
      .join("");
    result.innerHTML = `<h2>User Details:</h2>
                        <h4>Name: ${userData.name}</h4>
                        <p>Email: ${userData.email}</p>
                        <h3>Posts:</h3>
                        <ul>
                        ${postsList}
                        </ul>`;
  } catch (error) {
    result.innerHTML = "<h3>Something went wrong!</h3>";
  }
};
