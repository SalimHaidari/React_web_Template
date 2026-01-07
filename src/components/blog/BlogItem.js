import './Blog.css'
function BlogItem({ blogImg, blogTitle, blogDesc, blogAuthor, blogTime }) {
    return (

        <div class="col-4">
            <div class="blog-box">
                <div class="blog-img">
                    <img src={blogImg} class="img-fluid" />
                </div>
                <div class="blog-content">
                    <h3 class="blog-title">{blogTitle}</h3>
                    <p class="blog-desc">{blogDesc}</p>
                </div>
                <div class="blog-footer">
                    <div class="post-author">
                        <p>{blogAuthor}</p>
                    </div>
                    <div class="post-date">
                        <span class="bi bi-clock"></span>{blogTime}</div>
                </div>
            </div>
        </div>

    )
} export default BlogItem