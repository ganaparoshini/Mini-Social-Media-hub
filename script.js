let posts = JSON.parse(localStorage.getItem("posts")) || [];

/* SHOW POSTS */

function renderPosts(){

    const container =
    document.getElementById("postsContainer");

    container.innerHTML = "";

    [...posts].reverse().forEach((post,index)=>{

        container.innerHTML += `

        <div class="post">

            <div class="post-header">

                <div class="avatar">
                    U
                </div>

                <div class="username">
                    User
                </div>

            </div>

            <p>${post.text}</p>

            <small>${post.time}</small>

            <div class="actions">

                <button onclick="likePost(${posts.length-1-index})">
                    ❤️ ${post.likes}
                </button>

                <button class="delete-btn"
                onclick="deletePost(${posts.length-1-index})">
                    Delete
                </button>

            </div>

        </div>

        `;
    });
}

/* ADD POST */

function addPost(){

    const input =
    document.getElementById("postInput");

    if(input.value.trim() === ""){

        alert("Write something!");

        return;
    }

    posts.push({

        text:input.value,

        likes:0,

        time:new Date().toLocaleString()

    });

    localStorage.setItem(

        "posts",

        JSON.stringify(posts)

    );

    input.value = "";

    renderPosts();
}

/* LIKE POST */

function likePost(index){

    posts[index].likes++;

    localStorage.setItem(

        "posts",

        JSON.stringify(posts)

    );

    renderPosts();
}

/* DELETE POST */

function deletePost(index){

    posts.splice(index,1);

    localStorage.setItem(

        "posts",

        JSON.stringify(posts)

    );

    renderPosts();
}

/* DARK MODE */

function toggleDarkMode(){

    document.body.classList.toggle("dark");
}

/* INITIAL LOAD */

renderPosts();