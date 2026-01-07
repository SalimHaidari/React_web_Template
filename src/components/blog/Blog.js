import BlogItem from "./BlogItem"
import blogImage1 from '../../assets/images/post-1.jpg'
import blogImage2 from '../../assets/images/post-2.jpg'
import blogImage3 from '../../assets/images/post-3.jpg'

function Blog() {

    let blogItems = [
        {
            blogImg: blogImage1,
            blogTitle: 'News Tilte 1',
            blogDesc: 'Proin eget tortor risus. Pellentesque in ipsum id orci porta dapibus Praesent sapien massa, convallis a pellentesque nec egestas non nisi',
            blogAuthor: 'Salim Haidari',
            blogTime: '10'

        },
        {
            blogImg: blogImage2,
            blogTitle: 'News Title 12',
            blogDesc: 'Proin eget tortor risus. Pellentesque in ipsum id orci porta dapibus Praesent sapien massa, convallis a pellentesque nec egestas non nisi',
            blogAuthor: 'Yazdan Mohammadi',
            blogTime: '10'

        },
        {
            blogImg: blogImage3,
            blogTitle: 'News Title 2',
            blogDesc: 'Proin eget tortor risus. Pellentesque in ipsum id orci porta dapibus Praesent sapien massa, convallis a pellentesque nec egestas non nisi',
            blogAuthor: 'Zaki Yasa',
            blogTime: '10'

        },


    ]
    return (
        <section id="blog">
            <div class="container">
                <div class="section-info">
                    <h2 class="section-title">BLOG</h2>
                    <p class="section-desc">
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                    </p>
                </div>
                <div class="row">
                    {blogItems.map(b => <BlogItem{...b} />)}

                </div>
            </div>
        </section>


    )
} export default Blog